// Store conversation history per Teams conversation (in-memory)
export interface ChatEntry {
  role: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

const MAX_ENTRIES_PER_CONVERSATION = 100;
const CONVERSATION_TTL_MS = 24 * 60 * 60 * 1000;
const SWEEP_INTERVAL_MS = 60 * 60 * 1000;

const logs = new Map<string, ChatEntry[]>();

export function addEntry(conversationId: string, role: 'user' | 'bot', text: string) {
  if (!logs.has(conversationId)) logs.set(conversationId, []);
  const entries = logs.get(conversationId)!;
  entries.push({ role, text, timestamp: new Date() });
  if (entries.length > MAX_ENTRIES_PER_CONVERSATION) {
    entries.splice(0, entries.length - MAX_ENTRIES_PER_CONVERSATION);
  }
}

setInterval(() => {
  const cutoff = Date.now() - CONVERSATION_TTL_MS;
  for (const [id, entries] of logs) {
    const last = entries[entries.length - 1];
    if (!last || last.timestamp.getTime() < cutoff) logs.delete(id);
  }
}, SWEEP_INTERVAL_MS).unref();

export function getLog(conversationId: string): ChatEntry[] {
  return logs.get(conversationId) ?? [];
}

export function clearLog(conversationId: string) {
  logs.delete(conversationId);
}

export function formatLogForTicket(conversationId: string): string {
  const entries = getLog(conversationId);
  if (entries.length === 0) return '(Không có lịch sử trò chuyện)';

  return entries
    .map((e) => {
      const time = e.timestamp.toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
      const label = e.role === 'user' ? 'Nhân viên' : 'PolicyBot';
      return `[${time}] ${label}: ${e.text}`;
    })
    .join('\n');
}