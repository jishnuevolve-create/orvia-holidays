import { randomUUID } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { EMPTY_ENQUIRY, FIELDS, fullPhone, toISODate, validateEnquiry, type Enquiry } from '../shared/enquiry.ts';

type Env = Record<string, string | undefined>;
type Result = { status: number; body: Record<string, unknown> };
type Submission = Record<string, string>;

const TIMEOUT_MS = 10_000;

function clean(value: unknown): string {
  // Strip control characters except newline and tab, so values are safe in headers and logs.
  return typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim() : '';
}

async function sendWebhook(url: string, submission: Submission) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(submission),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  // Google Apps Script reports crashes and sign-in walls as a 200 HTML page.
  if (res.headers.get('content-type')?.includes('text/html')) throw new Error('webhook returned an HTML page');
}

async function sendEmail(env: Env, submission: Submission) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ENQUIRY_EMAIL_FROM,
      to: env.ENQUIRY_EMAIL_TO!.split(',').map((s) => s.trim()),
      reply_to: submission.email,
      subject: `Consultation request: ${submission.name!.replace(/\s+/g, ' ')} (${submission.service})`,
      text: Object.entries(submission).map(([k, v]) => `${k}: ${v || '-'}`).join('\n'),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`email API responded ${res.status}`);
}

async function saveToFile(path: string, submission: Submission) {
  await mkdir(dirname(path), { recursive: true });
  await appendFile(path, JSON.stringify(submission) + '\n', 'utf8');
}

function destinations(env: Env, submission: Submission) {
  const list: { name: string; run: () => Promise<void> }[] = [];
  if (env.ENQUIRY_FILE) list.push({ name: 'file', run: () => saveToFile(env.ENQUIRY_FILE!, submission) });
  if (env.ENQUIRY_WEBHOOK_URL) list.push({ name: 'webhook', run: () => sendWebhook(env.ENQUIRY_WEBHOOK_URL!, submission) });
  if (env.RESEND_API_KEY && env.ENQUIRY_EMAIL_TO && env.ENQUIRY_EMAIL_FROM) {
    list.push({ name: 'email', run: () => sendEmail(env, submission) });
  }
  return list;
}

/** Validates an enquiry and delivers it. Reports success only once a destination has accepted it. */
export async function handleEnquiry(input: unknown, env: Env): Promise<Result> {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { status: 400, body: { ok: false, error: 'invalid_request' } };
  }
  const raw = input as Record<string, unknown>;

  // Hidden field that only bots fill in. Answer normally so they do not adapt.
  if (clean(raw.website)) return { status: 200, body: { ok: true } };

  const enquiry: Enquiry = { ...EMPTY_ENQUIRY };
  for (const field of FIELDS) enquiry[field] = clean(raw[field]);

  // The visitor may be in a timezone where it is still yesterday for this server.
  const today = toISODate(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const errors = validateEnquiry(enquiry, today);
  if (Object.keys(errors).length) return { status: 422, body: { ok: false, error: 'validation', errors } };

  const { dialCode: _dialCode, ...details } = enquiry;
  const submission: Submission = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    status: 'Appointment requested',
    ...details,
    phone: fullPhone(enquiry),
    timezone: clean(raw.timezone).slice(0, 60),
  };

  const targets = destinations(env, submission);
  const results = await Promise.allSettled(targets.map((t) => t.run()));
  results.forEach((r, i) => {
    // Log the failure and reference only, never the visitor's details.
    if (r.status === 'rejected') console.error(`[enquiry ${submission.id}] ${targets[i]!.name} failed: ${String(r.reason)}`);
  });
  if (!targets.length) console.error('[enquiry] No destination configured. See .env.example.');
  if (!results.some((r) => r.status === 'fulfilled')) return { status: 503, body: { ok: false, error: 'undelivered' } };

  return { status: 200, body: { ok: true, reference: submission.id } };
}
