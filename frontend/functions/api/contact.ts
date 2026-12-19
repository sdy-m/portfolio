export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface ContactFunctionEnv {
  DB?: D1Database;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFY_TO?: string;
  CONTACT_NOTIFY_FROM?: string;
  CONTACT_RATE_LIMIT_MAX?: string;
  CONTACT_RATE_LIMIT_WINDOW_MINUTES?: string;
}

export interface PagesFunctionContext<Env = ContactFunctionEnv> {
  request: Request;
  env: Env;
  waitUntil?: (promise: Promise<unknown>) => void;
}

interface ValidatedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_RATE_LIMIT_WINDOW_MINUTES = 60;

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}

function formatUtcIsoSeconds(date: Date): string {
  return date.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) {
    return fallback;
  }
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ');
}

function validatePayload(raw: unknown): { data?: ValidatedContactPayload; details?: Record<string, string> } {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { details: { body: 'Request body must be a JSON object.' } };
  }

  const record = raw as Record<string, unknown>;
  const details: Record<string, string> = {};

  const name = typeof record['name'] === 'string' ? record['name'].trim() : '';
  const email = typeof record['email'] === 'string' ? record['email'].trim() : '';
  const subject = typeof record['subject'] === 'string' ? record['subject'].trim() : '';
  const message = typeof record['message'] === 'string' ? record['message'].trim() : '';

  if (name.length < 2 || name.length > 100) {
    details['name'] = 'Name must be between 2 and 100 characters.';
  }
  if (!email || email.length > 255 || !EMAIL_PATTERN.test(email)) {
    details['email'] = 'A valid email address (max 255 characters) is required.';
  }
  if (subject.length < 3 || subject.length > 200) {
    details['subject'] = 'Subject must be between 3 and 200 characters.';
  }
  if (message.length < 10 || message.length > 2000) {
    details['message'] = 'Message must be between 10 and 2000 characters.';
  }

  if (Object.keys(details).length > 0) {
    return { details };
  }

  return { data: { name, email, subject, message } };
}

async function sendResendNotification(
  env: ContactFunctionEnv,
  payload: ValidatedContactPayload
): Promise<void> {
  const apiKey = env.RESEND_API_KEY?.trim() ?? '';
  const to = env.CONTACT_NOTIFY_TO?.trim() ?? '';
  const from = env.CONTACT_NOTIFY_FROM?.trim() ?? '';

  if (!apiKey || !to || !from) {
    console.warn('Contact email notification skipped: RESEND_API_KEY, CONTACT_NOTIFY_TO, or CONTACT_NOTIFY_FROM not configured.');
    return;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: singleLine(payload.email),
        subject: `[Portfolio] ${singleLine(payload.subject)}`,
        text: `From: ${singleLine(payload.name)} <${singleLine(payload.email)}>\n\n${payload.message}`
      })
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`Failed to send contact notification email via Resend (${response.status}): ${errorText}`);
    }
  } catch (error) {
    console.error('Failed to send contact notification email via Resend', error);
  }
}

export async function onRequestPost(context: PagesFunctionContext<ContactFunctionEnv>): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await context.request.json();
  } catch {
    return jsonResponse(400, {
      status: 400,
      error: 'Bad Request',
      message: 'Invalid JSON request body.'
    });
  }

  const validation = validatePayload(rawBody);
  if (!validation.data) {
    return jsonResponse(400, {
      status: 400,
      error: 'Bad Request',
      message: 'Validation failed',
      details: validation.details
    });
  }

  const db = context.env.DB;
  if (!db) {
    console.error('Contact storage error: D1 binding "DB" is not configured.');
    return jsonResponse(500, {
      status: 500,
      error: 'Internal Server Error',
      message: 'Contact storage is not configured.'
    });
  }

  const { name, email, subject, message } = validation.data;
  const clientIp = context.request.headers.get('CF-Connecting-IP')?.trim() || 'unknown';
  const now = new Date();
  const createdAt = formatUtcIsoSeconds(now);

  try {
    const maxRequests = parsePositiveInt(context.env.CONTACT_RATE_LIMIT_MAX, DEFAULT_RATE_LIMIT_MAX);
    const windowMinutes = parsePositiveInt(
      context.env.CONTACT_RATE_LIMIT_WINDOW_MINUTES,
      DEFAULT_RATE_LIMIT_WINDOW_MINUTES
    );

    if (clientIp !== 'unknown') {
      const cutoff = formatUtcIsoSeconds(new Date(now.getTime() - windowMinutes * 60_000));
      const rateRow = await db
        .prepare('SELECT COUNT(*) AS count FROM contact_messages WHERE ip_address = ? AND created_at >= ?')
        .bind(clientIp, cutoff)
        .first<{ count: number | string }>();

      const recentCount = Number(rateRow?.count ?? 0);
      if (recentCount >= maxRequests) {
        return jsonResponse(429, {
          status: 429,
          error: 'Too Many Requests',
          message: 'Too many messages sent. Please try again later.'
        });
      }
    }

    await db
      .prepare(
        'INSERT INTO contact_messages (name, email, subject, message, ip_address, created_at) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .bind(name, email, subject, message, clientIp, createdAt)
      .run();
  } catch (error) {
    console.error('Failed to persist contact message in D1', error);
    return jsonResponse(500, {
      status: 500,
      error: 'Internal Server Error',
      message: 'Unable to save contact message.'
    });
  }

  const notifyPromise = sendResendNotification(context.env, validation.data);
  if (context.waitUntil) {
    context.waitUntil(notifyPromise);
  } else {
    await notifyPromise;
  }

  return jsonResponse(201, {
    success: true,
    message: `Thank you, ${name}! Your message has been sent successfully. I will get back to you soon.`
  });
}
