import {
  ActivityHandler,
  MessageFactory,
  TurnContext,
  BotFrameworkAdapter,
  ConversationReference,
} from 'botbuilder';
import { sendMessage } from './aiqClient';
import { addEntry, clearLog, getLog } from './conversationLog';
import { sendTicketToHR } from './ticketService';

// Map Teams conversation ID → AIQ session ID (multi-turn context)
const threadMap = new Map<string, string>();

interface PendingEscalation {
  userQuestion: string;
  botReply: string;
  createdAt: number;
}

const pendingEscalation = new Map<string, PendingEscalation>();
const PENDING_TTL_MS = 5 * 60 * 1000;

// Per-conversation work queue — serializes message handling so concurrent
// messages from the same user can't race on threadMap / pendingEscalation.
const conversationLocks = new Map<string, Promise<void>>();

function withConversationLock(conversationId: string, fn: () => Promise<void>): Promise<void> {
  const prev = conversationLocks.get(conversationId) ?? Promise.resolve();
  const next = prev.then(fn, fn).catch((err) => {
    console.error('[lock] task failed:', err);
  });
  conversationLocks.set(conversationId, next);
  next.finally(() => {
    if (conversationLocks.get(conversationId) === next) {
      conversationLocks.delete(conversationId);
    }
  });
  return next;
}

const YES_INPUTS = new Set(['có', 'co', 'yes', 'y', 'ok', 'đồng ý', 'dong y']);
const NO_INPUTS = new Set(['không', 'khong', 'no', 'n', 'huỷ', 'huy', 'cancel']);

const ESCALATE_MARKER = '[ESCALATE]';

function shouldEscalate(reply: string): boolean {
  return reply.includes(ESCALATE_MARKER);
}

function stripEscalateMarker(reply: string): string {
  return reply.split(ESCALATE_MARKER).join('').trim();
}

export class PolicyBot extends ActivityHandler {
  private adapter: BotFrameworkAdapter;

  constructor(adapter: BotFrameworkAdapter) {
    super();
    this.adapter = adapter;

    this.onMembersAdded(async (context, next) => {
      for (const member of context.activity.membersAdded ?? []) {
        if (member.id !== context.activity.recipient.id) {
          await context.sendActivity(
            MessageFactory.text(
              'Xin chào! Tôi là PolicyBot — trợ lý tra cứu chính sách nội bộ.\n\n' +
                'Bạn có thể hỏi tôi bất kỳ câu hỏi nào về policy, quy trình HR, hoặc guideline công ty.\n\n' +
                'Lệnh hỗ trợ:\n' +
                '- **/reset** — Bắt đầu cuộc trò chuyện mới\n' +
                '- **/ticket** — Gửi yêu cầu hỗ trợ cho HR'
            )
          );
        }
      }
      await next();
    });

    this.onMessage(async (context, next) => {
      // Strip @PolicyBot mention so commands match in group/channel chats
      const cleanedText = TurnContext.removeRecipientMention(context.activity) ?? context.activity.text ?? '';
      const userMessage = cleanedText.trim();
      if (!userMessage) return await next();

      const conversationId = context.activity.conversation.id;
      const conversationReference = TurnContext.getConversationReference(context.activity);
      const userName = context.activity.from.name || 'Unknown';

      // Queue the work; the HTTP turn returns immediately so Teams gets a fast ack.
      withConversationLock(conversationId, () =>
        this._handleMessage(conversationId, userName, userMessage, conversationReference)
      );

      await next();
    });
  }

  private async _handleMessage(
    conversationId: string,
    userName: string,
    userMessage: string,
    conversationReference: Partial<ConversationReference>
  ): Promise<void> {
    const lower = userMessage.toLowerCase();

    if (lower === '/reset') {
      threadMap.delete(conversationId);
      clearLog(conversationId);
      pendingEscalation.delete(conversationId);
      await this._send(conversationReference, 'Đã reset cuộc trò chuyện. Bạn có thể bắt đầu câu hỏi mới.');
      return;
    }

    // Drop expired pending escalation
    const stalePending = pendingEscalation.get(conversationId);
    if (stalePending && Date.now() - stalePending.createdAt > PENDING_TTL_MS) {
      pendingEscalation.delete(conversationId);
    }

    if (lower === '/ticket') {
      await this._handleTicketCommand(conversationId, userName, conversationReference);
      return;
    }

    // Active pending escalation: yes → ticket, no → cancel, anything else →
    // cancel and forward to AIQ as a normal new question.
    const activePending = pendingEscalation.get(conversationId);
    if (activePending) {
      if (YES_INPUTS.has(lower)) {
        pendingEscalation.delete(conversationId);
        await this._createTicket(
          conversationId,
          userName,
          activePending.userQuestion,
          activePending.botReply,
          conversationReference
        );
        return;
      }
      if (NO_INPUTS.has(lower)) {
        pendingEscalation.delete(conversationId);
        await this._send(
          conversationReference,
          'OK, nếu cần hỗ trợ sau này, bạn có thể gõ **/ticket** bất kỳ lúc nào.'
        );
        return;
      }
      pendingEscalation.delete(conversationId);
      // fall through: treat as a fresh question
    }

    await this._forwardToAgent(conversationId, userMessage, conversationReference);
  }

  private async _handleTicketCommand(
    conversationId: string,
    userName: string,
    conversationReference: Partial<ConversationReference>
  ): Promise<void> {
    const pending = pendingEscalation.get(conversationId);
    if (pending) {
      pendingEscalation.delete(conversationId);
      await this._createTicket(
        conversationId,
        userName,
        pending.userQuestion,
        pending.botReply,
        conversationReference
      );
      return;
    }

    // Fallback: build ticket from the latest user/bot exchange in the log
    const log = getLog(conversationId);
    const lastUser = [...log]
      .reverse()
      .find((e) => e.role === 'user' && e.text.trim().toLowerCase() !== '/ticket');
    const lastBot = [...log].reverse().find((e) => e.role === 'bot');

    if (lastUser) {
      await this._createTicket(
        conversationId,
        userName,
        lastUser.text,
        lastBot?.text ?? '(Bot chưa trả lời)',
        conversationReference
      );
      return;
    }

    await this._send(
      conversationReference,
      'Bạn muốn gửi yêu cầu gì cho HR? Hãy nhập câu hỏi/mô tả vấn đề trước, sau đó gõ **/ticket** để gửi.'
    );
  }

  private async _forwardToAgent(
    conversationId: string,
    userMessage: string,
    conversationReference: Partial<ConversationReference>
  ): Promise<void> {
    addEntry(conversationId, 'user', userMessage);

    await this.adapter.continueConversation(conversationReference, async (ctx) => {
      await ctx.sendActivity({ type: 'typing' });
    });

    const existingThreadId = threadMap.get(conversationId);

    try {
      const { reply, threadId } = await sendMessage(userMessage, existingThreadId);
      if (threadId) threadMap.set(conversationId, threadId);

      const cleanReply = stripEscalateMarker(reply);

      if (shouldEscalate(reply)) {
        const escalationMessage =
          cleanReply +
          '\n\n---\n\n' +
          'Câu hỏi này có thể cần HR hỗ trợ trực tiếp. ' +
          'Bạn có muốn tôi **gửi yêu cầu cho HR** không? (Có / Không)';
        pendingEscalation.set(conversationId, {
          userQuestion: userMessage,
          botReply: cleanReply,
          createdAt: Date.now(),
        });
        addEntry(conversationId, 'bot', escalationMessage);
        await this._send(conversationReference, escalationMessage);
      } else {
        addEntry(conversationId, 'bot', cleanReply);
        await this._send(conversationReference, cleanReply);
      }
    } catch (error) {
      console.error('AIQ error:', error);
      await this._send(conversationReference, 'Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau.');
    }
  }

  private async _send(
    conversationReference: Partial<ConversationReference>,
    text: string
  ): Promise<void> {
    await this.adapter.continueConversation(conversationReference, async (ctx) => {
      await ctx.sendActivity(MessageFactory.text(text));
    });
  }

  private async _createTicket(
    conversationId: string,
    userName: string,
    userQuestion: string,
    botReply: string,
    conversationReference: Partial<ConversationReference>
  ): Promise<void> {
    const success = await sendTicketToHR({
      conversationId,
      userName,
      userQuestion,
      botReply,
    });

    await this._send(
      conversationReference,
      success
        ? 'Đã gửi yêu cầu cho HR. Bộ phận HR sẽ liên hệ bạn sớm nhất có thể.'
        : 'Không thể gửi yêu cầu lúc này. Vui lòng liên hệ HR trực tiếp.'
    );
  }
}
