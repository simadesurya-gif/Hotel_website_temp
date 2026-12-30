/**
 * Pengiriman email transaksional lewat HTTP API Resend (tanpa dependensi SDK).
 * Semua fungsi di modul ini hanya dipakai di server (route handler).
 */

export interface EmailMessage {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

export interface EmailRow {
  label: string;
  value: string;
}

export type SendEmailResult = { ok: true } | { ok: false; error: string };

const DEFAULT_FROM = 'Aranya Ubud <onboarding@resend.dev>';

function resendEndpoint(): string {
  return process.env.RESEND_API_URL?.trim() || 'https://api.resend.com/emails';
}

export function getMailFrom(): string {
  return process.env.MAIL_FROM?.trim() || DEFAULT_FROM;
}

/** "a@x.com, b@y.com" -> ["a@x.com", "b@y.com"] */
export function parseRecipients(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Email dianggap aktif bila RESEND_API_KEY tersedia. */
export function isEmailDeliveryConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendEmail(message: EmailMessage): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: 'not_configured' };

  try {
    const response = await fetch(resendEndpoint(), {
      method: 'POST',
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: getMailFrom(),
        to: message.to,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error('[email] Layanan email menolak permintaan:', response.status, detail.slice(0, 400));
      return { ok: false, error: `http_${response.status}` };
    }

    return { ok: true };
  } catch (error) {
    console.error('[email] Gagal menghubungi layanan email:', error);
    return { ok: false, error: 'network' };
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Templat email internal yang sederhana dan aman: seluruh nilai dari tamu
 * di-escape, baris kosong pada pesan dipertahankan.
 */
export function renderEmailHtml(input: {
  heading: string;
  intro?: string;
  rows: EmailRow[];
  body?: string;
  footer?: string;
}): string {
  const rows = input.rows
    .map(
      (row) => `
        <tr>
          <td style="padding:8px 16px 8px 0;color:#6b665d;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(row.label)}</td>
          <td style="padding:8px 0;color:#1d3529;font-size:14px;font-weight:600;vertical-align:top;">${escapeHtml(row.value)}</td>
        </tr>`,
    )
    .join('');

  const intro = input.intro
    ? `<p style="margin:0 0 16px;color:#1d1c19;font-size:14px;line-height:1.6;">${escapeHtml(input.intro)}</p>`
    : '';
  const body = input.body
    ? `<div style="margin:20px 0 0;padding:16px 18px;background:#f7f2e9;border-left:3px solid #b9854b;color:#1d1c19;font-size:14px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(input.body)}</div>`
    : '';
  const footer = input.footer
    ? `<p style="margin:20px 0 0;color:#6b665d;font-size:12px;line-height:1.6;">${escapeHtml(input.footer)}</p>`
    : '';

  return `<!doctype html>
<html lang="id">
  <body style="margin:0;padding:24px;background:#efe6d6;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fffdf9;border:1px solid #e2d6c0;">
      <tr>
        <td style="padding:24px 28px;background:#1d3529;color:#f7f2e9;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#d8b187;">Aranya Ubud — Situs Web</div>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;line-height:1.3;">${escapeHtml(input.heading)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          ${intro}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
          ${body}
          ${footer}
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Baris "Label: nilai" untuk versi teks biasa. */
export function textRows(rows: EmailRow[]): string {
  return rows.map((row) => `${row.label}: ${row.value}`).join('\n');
}
