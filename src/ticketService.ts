import * as nodemailer from 'nodemailer';
import { formatLogForTicket } from './conversationLog';

const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';
const HR_EMAIL = process.env.HR_EMAIL || '';

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
});

export interface TicketInfo {
  conversationId: string;
  userName: string;
  userQuestion: string;
  botReply: string;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendTicketToHR(ticket: TicketInfo): Promise<boolean> {
  if (!SMTP_USER || !HR_EMAIL) {
    console.error('[Ticket] SMTP_USER hoặc HR_EMAIL chưa được cấu hình');
    return false;
  }

  const conversationLog = formatLogForTicket(ticket.conversationId);
  const now = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  const subject = `[PolicyBot Ticket] Yêu cầu hỗ trợ từ ${ticket.userName} — ${now}`;

  const html = `
    <h2>PolicyBot — Yêu cầu hỗ trợ HR</h2>
    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
      <tr><td><b>Thời gian</b></td><td>${escapeHtml(now)}</td></tr>
      <tr><td><b>Nhân viên</b></td><td>${escapeHtml(ticket.userName)}</td></tr>
      <tr><td><b>Câu hỏi cuối</b></td><td>${escapeHtml(ticket.userQuestion)}</td></tr>
      <tr><td><b>Bot trả lời</b></td><td>${escapeHtml(ticket.botReply)}</td></tr>
    </table>
    <h3>Lịch sử trò chuyện đầy đủ</h3>
    <pre style="background:#f5f5f5;padding:12px;border-radius:4px;white-space:pre-wrap;">${escapeHtml(conversationLog)}</pre>
    <p style="color:#888;font-size:12px;">Email này được gửi tự động từ PolicyBot khi câu hỏi vượt phạm vi tài liệu.</p>
  `;

  try {
    await transporter.sendMail({
      from: `"PolicyBot" <${SMTP_USER}>`,
      to: HR_EMAIL,
      subject,
      html,
    });
    console.log(`[Ticket] Đã gửi ticket cho HR: ${ticket.userName}`);
    return true;
  } catch (err) {
    console.error('[Ticket] Lỗi gửi email:', err);
    return false;
  }
}