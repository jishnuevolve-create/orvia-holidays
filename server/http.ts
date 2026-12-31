import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleEnquiry } from './enquiry.ts';

const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  return ++entry.count > MAX_PER_WINDOW;
}

function clientIp(req: IncomingMessage, trustProxy: boolean): string {
  // The last hop is the one our own proxy added; earlier entries can be forged.
  const forwarded = trustProxy ? String(req.headers['x-forwarded-for'] ?? '').split(',').at(-1)?.trim() : '';
  return forwarded || req.socket.remoteAddress || 'unknown';
}

async function readBody(req: IncomingMessage): Promise<string | null> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/** Node adapter for POST /api/enquiry, shared by the dev and production servers. */
export async function enquiryRoute(req: IncomingMessage, res: ServerResponse, env: Record<string, string | undefined>) {
  const send = (status: number, body: unknown) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
  };
  try {
    if (req.method !== 'POST') return send(405, { ok: false, error: 'method_not_allowed' });
    // Requiring JSON also stops other sites from posting here with a plain HTML form.
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { ok: false, error: 'json_required' });
    if (rateLimited(clientIp(req, env.TRUST_PROXY === 'true'))) return send(429, { ok: false, error: 'rate_limited' });
    const text = await readBody(req);
    if (text === null) return send(413, { ok: false, error: 'too_large' });
    let json: unknown;
    try {
      json = JSON.parse(text);
    } catch {
      return send(400, { ok: false, error: 'invalid_json' });
    }
    const result = await handleEnquiry(json, env);
    send(result.status, result.body);
  } catch (error) {
    console.error('[enquiry] unexpected error', error);
    if (!res.headersSent) send(500, { ok: false, error: 'server_error' });
  }
}
