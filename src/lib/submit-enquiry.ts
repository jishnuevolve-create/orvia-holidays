import type { Enquiry, FieldErrors } from '../../shared/enquiry.ts';
import { fullPhone } from '../../shared/enquiry.ts';

export type SubmitResult = { ok: true } | { ok: false; message: string; errors?: FieldErrors };

const EXTERNAL = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

export async function submitEnquiry(enquiry: Enquiry, website: string): Promise<SubmitResult> {
  // The client preview is static hosting with nowhere to deliver an enquiry, so say so and send nothing.
  if (import.meta.env.VITE_PREVIEW === 'true') {
    return { ok: false, message: 'This is a preview of the website, so your request was not sent. The form will accept requests once the site launches.' };
  }
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const payload = EXTERNAL
    ? { ...enquiry, phone: fullPhone(enquiry), timezone }
    : { ...enquiry, website, timezone };
  if (EXTERNAL && website) return { ok: true };

  try {
    const res = await fetch(EXTERNAL || '/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20_000),
    });
    const isJson = res.headers.get('content-type')?.includes('json');
    const body = isJson ? ((await res.json()) as { ok?: boolean; errors?: FieldErrors }) : null;
    // Our endpoint must confirm explicitly: a static host answering 200 with a web page is not a delivery.
    if (res.ok && (EXTERNAL || body?.ok === true)) return { ok: true };
    if (res.status === 422 && body?.errors) {
      return { ok: false, message: 'Some details need another look.', errors: body.errors };
    }
    if (res.status === 429) {
      return { ok: false, message: 'Too many requests from this connection. Wait 10 minutes, then send it again.' };
    }
    return { ok: false, message: 'Your request was not sent because our system could not save it. Your details are still here, so please try again shortly.' };
  } catch {
    return { ok: false, message: 'Your request was not sent. Check your internet connection and try again. Your details are still here.' };
  }
}
