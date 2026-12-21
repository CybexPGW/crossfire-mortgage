import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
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

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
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

  // Silently accept honeypot bot submissions without sending email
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
  const fullName = `${firstName} ${lastName}`;
  const loanLabel = loanType || 'General Mortgage Inquiry';
  const submittedAt = new Date().toLocaleString('en-US', {
    timeZone: 'America/New_York',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const textBody = [
    `New Website Inquiry — ${SITE.companyName}`,
    `Reference: ${referenceId}`,
    `Submitted: ${submittedAt} ET`,
    '',
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Loan Option: ${loanLabel}`,
    '',
    'Message:',
    message,
    '',
    '---',
    `Reply directly to this email to respond to ${fullName}.`,
  ].join('\n');

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#f2f3ee;font-family:Arial,Helvetica,sans-serif;color:#141d28;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e3e5df;">
      <tr>
        <td style="background:#1a3150;padding:20px 28px;border-bottom:4px solid #4ea82a;">
          <p style="margin:0;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#34d32e;font-weight:bold;">New Website Inquiry</p>
          <h1 style="margin:6px 0 0;font-size:22px;color:#ffffff;font-family:Georgia,serif;">${escapeHtml(SITE.companyName)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <p style="margin:0 0 16px;font-size:13px;color:#4b5563;">
            <strong>Reference:</strong> ${escapeHtml(referenceId)} &nbsp;&middot;&nbsp; <strong>Submitted:</strong> ${escapeHtml(submittedAt)} ET
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;background:#fafaf7;border:1px solid #e3e5df;border-radius:10px;font-size:14px;">
            <tr>
              <td style="width:130px;font-weight:bold;color:#1a3150;border-bottom:1px solid #e3e5df;">Name</td>
              <td style="border-bottom:1px solid #e3e5df;">${escapeHtml(fullName)}</td>
            </tr>
            <tr>
              <td style="font-weight:bold;color:#1a3150;border-bottom:1px solid #e3e5df;">Email</td>
              <td style="border-bottom:1px solid #e3e5df;"><a href="mailto:${escapeHtml(email)}" style="color:#1a3150;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:bold;color:#1a3150;border-bottom:1px solid #e3e5df;">Phone</td>
              <td style="border-bottom:1px solid #e3e5df;">${phone ? escapeHtml(phone) : '<span style="color:#6b7684;">Not provided</span>'}</td>
            </tr>
            <tr>
              <td style="font-weight:bold;color:#1a3150;">Loan Option</td>
              <td>${escapeHtml(loanLabel)}</td>
            </tr>
          </table>
          <div style="margin-top:20px;">
            <p style="margin:0 0 8px;font-size:13px;font-weight:bold;text-transform:uppercase;letter-spacing:0.6px;color:#1a3150;">Message</p>
            <div style="padding:16px;background:#fafaf7;border-left:4px solid #4ea82a;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>
          <p style="margin:20px 0 0;font-size:12px;color:#6b7684;">
            Reply directly to this email to respond to ${escapeHtml(fullName)} (${escapeHtml(email)}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    const sendResult = await env.EMAIL.send({
      from: {
        email: 'website@crossfiremortgage.com',
        name: 'Crossfire Mortgage Website',
      },
      to: [
        { email: SITE.brokerOwner.email, name: SITE.brokerOwner.name },
        { email: SITE.businessDevelopment.email, name: SITE.businessDevelopment.name },
      ],
      replyTo: {
        email,
        name: fullName,
      },
      subject: `New Inquiry: ${fullName} — ${loanLabel} [${referenceId}]`,
      text: textBody,
      html: htmlBody,
    });

    console.log(
      JSON.stringify({
        event: 'contact_inquiry_emailed',
        referenceId,
        messageId: sendResult.messageId,
        recipients: [SITE.brokerOwner.email, SITE.businessDevelopment.email],
        loanType: loanLabel,
        receivedAt: new Date().toISOString(),
      })
    );
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'contact_inquiry_email_failed',
        referenceId,
        error: err instanceof Error ? err.message : String(err),
        receivedAt: new Date().toISOString(),
      })
    );

    return new Response(
      JSON.stringify({
        ok: false,
        error: `We couldn't send your message right now. Please call ${SITE.brokerOwner.phoneDisplay} or email ${SITE.brokerOwner.email} directly.`,
      }),
      { status: 502, headers }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      referenceId,
      message: `Thank you, ${firstName}! Your message has been sent to our team (Ref: ${referenceId}). We will follow up soon—or call ${SITE.brokerOwner.phoneDisplay} for immediate assistance.`,
    }),
    { status: 200, headers }
  );
};
