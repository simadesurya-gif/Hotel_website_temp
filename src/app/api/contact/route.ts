import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getContent } from '@/lib/content';
import {
  isEmailDeliveryConfigured,
  parseRecipients,
  renderEmailHtml,
  sendEmail,
  textRows,
  type EmailRow,
} from '@/lib/email';
import { clientIpFromHeaders, rateLimit } from '@/lib/rate-limit';

/**
 * Penerimaan formulir situs: kontak, pertanyaan acara, dan langganan buletin.
 *
 * - Kalau RESEND_API_KEY diatur, isi formulir dikirim sebagai email ke staf
 *   hotel (MAIL_TO atau email di konten situs) dan respons `200 { delivered: true }`.
 * - Kalau belum diatur, endpoint membalas `503 { code: "not_configured" }` dan
 *   formulir di browser memakai perilaku cadangan (WhatsApp / localStorage).
 * - Validasi gagal -> `400 { code: "validation", fields }`, terlalu sering ->
 *   `429`, layanan email gagal -> `502 { code: "delivery_failed" }`.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 20_000;

const localeField = z.enum(['id', 'en']).optional().default('id');
// Honeypot: field "website" tidak terlihat oleh tamu; bila terisi, permintaan dianggap bot.
const honeypotField = z.string().max(200).optional().default('');

const contactSchema = z.object({
  type: z.literal('contact'),
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  subject: z.string().trim().max(160).optional().default(''),
  message: z.string().trim().min(1).max(5000),
  locale: localeField,
  website: honeypotField,
});

const eventSchema = z.object({
  type: z.literal('event'),
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  eventType: z.enum(['wedding', 'meeting', 'celebration', 'other']),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .or(z.literal(''))
    .optional()
    .default(''),
  guests: z
    .string()
    .trim()
    .regex(/^\d{0,5}$/)
    .optional()
    .default(''),
  message: z.string().trim().max(5000).optional().default(''),
  locale: localeField,
  website: honeypotField,
});

const newsletterSchema = z.object({
  type: z.literal('newsletter'),
  email: z.email().max(200),
  locale: localeField,
  website: honeypotField,
});

const payloadSchema = z.discriminatedUnion('type', [contactSchema, eventSchema, newsletterSchema]);

type Payload = z.infer<typeof payloadSchema>;

const EVENT_TYPE_LABELS: Record<string, string> = {
  wedding: 'Pernikahan',
  meeting: 'Rapat / MICE',
  celebration: 'Perayaan pribadi',
  other: 'Lainnya',
};

const LANGUAGE_LABELS: Record<string, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

function json(body: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

function validationFields(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = typeof issue.path[0] === 'string' ? issue.path[0] : 'form';
    if (field in fields) continue;
    if (issue.code === 'too_big') fields[field] = 'tooLong';
    else if (field === 'email') fields[field] = 'invalidEmail';
    else fields[field] = 'required';
  }
  return fields;
}

function formatSubmittedAt(date: Date): string {
  try {
    const formatted = new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Asia/Makassar',
    }).format(date);
    return `${formatted} WITA`;
  } catch {
    return date.toISOString();
  }
}

interface BuiltEmail {
  subject: string;
  heading: string;
  intro?: string;
  rows: EmailRow[];
  body?: string;
  replyTo?: string;
}

function buildContactEmail(data: Extract<Payload, { type: 'contact' }>, submittedAt: string): BuiltEmail {
  const rows: EmailRow[] = [
    { label: 'Nama', value: data.name },
    { label: 'Email', value: data.email },
    ...(data.subject ? [{ label: 'Subjek', value: data.subject }] : []),
    { label: 'Bahasa tamu', value: LANGUAGE_LABELS[data.locale] ?? data.locale },
    { label: 'Waktu', value: submittedAt },
  ];
  return {
    subject: `[Situs] Pesan kontak — ${data.name}`,
    heading: 'Pesan kontak baru',
    intro: 'Pesan baru masuk melalui formulir kontak di situs web.',
    rows,
    body: data.message,
    replyTo: data.email,
  };
}

function buildEventEmail(data: Extract<Payload, { type: 'event' }>, submittedAt: string): BuiltEmail {
  const typeLabel = EVENT_TYPE_LABELS[data.eventType] ?? data.eventType;
  const rows: EmailRow[] = [
    { label: 'Nama', value: data.name },
    { label: 'Email', value: data.email },
    { label: 'Jenis acara', value: typeLabel },
    ...(data.eventDate ? [{ label: 'Perkiraan tanggal', value: data.eventDate }] : []),
    ...(data.guests ? [{ label: 'Perkiraan tamu', value: data.guests }] : []),
    { label: 'Bahasa tamu', value: LANGUAGE_LABELS[data.locale] ?? data.locale },
    { label: 'Waktu', value: submittedAt },
  ];
  return {
    subject: `[Situs] Pertanyaan acara (${typeLabel}) — ${data.name}`,
    heading: 'Pertanyaan acara baru',
    intro: 'Tamu berencana mengadakan acara dan meminta informasi lebih lanjut.',
    rows,
    body: data.message || undefined,
    replyTo: data.email,
  };
}

function buildNewsletterEmail(data: Extract<Payload, { type: 'newsletter' }>, submittedAt: string): BuiltEmail {
  return {
    subject: `[Situs] Pendaftaran buletin — ${data.email}`,
    heading: 'Langganan buletin baru',
    intro: 'Seorang tamu berlangganan buletin “Surat dari Ubud”.',
    rows: [
      { label: 'Email', value: data.email },
      { label: 'Bahasa tamu', value: LANGUAGE_LABELS[data.locale] ?? data.locale },
      { label: 'Waktu', value: submittedAt },
    ],
    replyTo: data.email,
  };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, code: 'payload_too_large' }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, code: 'invalid_json' }, 400);
  }

  // Bot yang mengisi honeypot mendapat respons sukses palsu tanpa email terkirim.
  // Diperiksa sebelum validasi agar bot dengan data asal-asalan pun lolos.
  if (typeof body === 'object' && body !== null) {
    const website = (body as Record<string, unknown>).website;
    if (typeof website === 'string' && website.trim() !== '') {
      return json({ ok: true, delivered: true });
    }
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, code: 'validation', fields: validationFields(parsed.error) }, 400);
  }
  const data = parsed.data;

  // Tanpa kunci email, endpoint tidak mengirim apa pun; tidak perlu memakai kuota
  // batas laju (dan smoke test berulang tidak saling mengunci).
  if (!isEmailDeliveryConfigured()) {
    return json({ ok: false, code: 'not_configured' }, 503);
  }

  const ip = clientIpFromHeaders(request.headers);
  const limit = rateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!limit.allowed) {
    return json(
      { ok: false, code: 'rate_limited', retryAfterSeconds: limit.retryAfterSeconds },
      429,
      { 'Retry-After': String(limit.retryAfterSeconds) },
    );
  }

  const content = await getContent();
  const { settings } = content;
  const configuredRecipients = parseRecipients(process.env.MAIL_TO);
  const fallbackRecipient = data.type === 'newsletter' ? settings.email : settings.reservationsEmail;
  const recipients = configuredRecipients.length > 0 ? configuredRecipients : [fallbackRecipient].filter(Boolean);

  if (recipients.length === 0) {
    console.error('[contact] Tidak ada alamat tujuan email (MAIL_TO kosong dan konten tidak memuat email).');
    return json({ ok: false, code: 'delivery_failed' }, 502);
  }

  const submittedAt = formatSubmittedAt(new Date());
  const built =
    data.type === 'contact'
      ? buildContactEmail(data, submittedAt)
      : data.type === 'event'
        ? buildEventEmail(data, submittedAt)
        : buildNewsletterEmail(data, submittedAt);

  const footer = [
    data.type === 'newsletter'
      ? 'Tambahkan alamat ini ke daftar pelanggan buletin Anda.'
      : 'Balas email ini untuk menjawab langsung kepada tamu.',
    `Dikirim otomatis oleh formulir situs web ${settings.name} pada ${submittedAt}.`,
  ].join(' ');

  const text = [built.heading, built.intro, '', textRows(built.rows), built.body ? `\n${built.body}` : '', `\n${footer}`]
    .filter((part): part is string => typeof part === 'string' && part !== '')
    .join('\n');

  const html = renderEmailHtml({
    heading: built.heading,
    intro: built.intro,
    rows: built.rows,
    body: built.body,
    footer,
  });

  const result = await sendEmail({
    to: recipients,
    replyTo: built.replyTo,
    subject: built.subject,
    text,
    html,
  });

  if (!result.ok) {
    return json({ ok: false, code: 'delivery_failed' }, 502);
  }

  return json({ ok: true, delivered: true });
}
