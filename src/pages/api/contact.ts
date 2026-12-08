import type { APIRoute } from 'astro';
import { SITE } from '../../data/site';

export const prerender = false;

interface ContactPayload {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  loanType?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request }) => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  };

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Invalid request payload. Please try submitting the form again.',
      }),
      { status: 400, headers }
    );
  }

  // Silently accept honeypot bot submissions without logging noise
  if (cleanString(body.website, 100).length > 0) {
    return new Response(
      JSON.stringify({
        ok: true,
        referenceId: crypto.randomUUID().slice(0, 8).toUpperCase(),
        message: 'Thank you for reaching out to Crossfire Mortgage Group LLC.',
      }),
      { status: 200, headers }
    );
  }

  const firstName = cleanString(body.firstName, 80);
  const lastName = cleanString(body.lastName, 80);
  const email = cleanString(body.email, 160);
  const phone = cleanString(body.phone, 40);
  const loanType = cleanString(body.loanType, 100);
  const message = cleanString(body.message, 3000);

  if (!firstName || !lastName) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Please enter both your first and last name.' }),
      { status: 400, headers }
    );
  }

  if (!email || !EMAIL_RE.test(email)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Please enter a valid email address.' }),
      { status: 400, headers }
    );
  }

  if (!message || message.length < 5) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Please include a short message about your financing goals.' }),
      { status: 400, headers }
    );
  }

  const referenceId = `CF-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  // Structured JSON log captured by Cloudflare Workers Logs & Traces
  console.log(
    JSON.stringify({
      event: 'contact_inquiry_received',
      referenceId,
      firstName,
      lastName,
      email,
      hasPhone: phone.length > 0,
      loanType: loanType || 'General Inquiry',
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    })
  );

  return new Response(
    JSON.stringify({
      ok: true,
      referenceId,
      message: `Thank you, ${firstName}! Your message has been received (Ref: ${referenceId}). Meaghan Teckenbrock will follow up soon—or call ${SITE.brokerOwner.phoneDisplay} for immediate assistance.`,
    }),
    { status: 200, headers }
  );
};
