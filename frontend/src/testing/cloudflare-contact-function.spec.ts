import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ContactFunctionEnv,
  D1Database,
  D1PreparedStatement,
  onRequestPost
} from '../../functions/api/contact';

interface MockDbOptions {
  recentCount?: number;
}

function createMockDb(options: MockDbOptions = {}) {
  const insertedRows: unknown[][] = [];
  const rateCheckQueries: unknown[][] = [];

  const db: D1Database = {
    prepare(query: string): D1PreparedStatement {
      let boundValues: unknown[] = [];
      const statement: D1PreparedStatement = {
        bind(...values: unknown[]) {
          boundValues = values;
          return statement;
        },
        async first<T>() {
          if (query.includes('COUNT(*)')) {
            rateCheckQueries.push(boundValues);
            return { count: options.recentCount ?? 0 } as T;
          }
          return null;
        },
        async run() {
          if (query.includes('INSERT INTO contact_messages')) {
            insertedRows.push(boundValues);
          }
          return { success: true };
        }
      };
      return statement;
    }
  };

  return { db, insertedRows, rateCheckQueries };
}

function createRequest(body: unknown, ip = '203.0.113.10'): Request {
  return new Request('https://portfolio.sdyworks.com/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'CF-Connecting-IP': ip
    },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}

describe('Cloudflare Pages /api/contact function', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 for invalid JSON or invalid field values', async () => {
    const { db } = createMockDb();

    const invalidJsonRes = await onRequestPost({
      request: createRequest('{not-json'),
      env: { DB: db }
    });
    expect(invalidJsonRes.status).toBe(400);

    const invalidFieldsRes = await onRequestPost({
      request: createRequest({
        name: 'A',
        email: 'not-an-email',
        subject: 'Hi',
        message: 'Too short'
      }),
      env: { DB: db }
    });
    expect(invalidFieldsRes.status).toBe(400);
    const body = (await invalidFieldsRes.json()) as { details: Record<string, string> };
    expect(Object.keys(body.details)).toEqual(['name', 'email', 'subject', 'message']);
  });

  it('returns 429 when rate limit count reaches the configured maximum', async () => {
    const { db, insertedRows } = createMockDb({ recentCount: 5 });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const response = await onRequestPost({
      request: createRequest({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Role inquiry',
        message: 'Hello, I would like to discuss an engineering role.'
      }),
      env: {
        DB: db,
        RESEND_API_KEY: 're_test_key',
        CONTACT_NOTIFY_TO: 'owner@example.com',
        CONTACT_NOTIFY_FROM: 'Portfolio <contact@sdyworks.com>'
      }
    });

    expect(response.status).toBe(429);
    expect(insertedRows).toHaveLength(0);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('persists to D1 and sends a Resend notification returning 201', async () => {
    const { db, insertedRows } = createMockDb({ recentCount: 0 });
    const backgroundTasks: Promise<unknown>[] = [];
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }));

    const env: ContactFunctionEnv = {
      DB: db,
      RESEND_API_KEY: 're_test_key',
      CONTACT_NOTIFY_TO: 'owner@example.com',
      CONTACT_NOTIFY_FROM: 'Portfolio <contact@sdyworks.com>'
    };

    const response = await onRequestPost({
      request: createRequest({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Role\r\ninquiry',
        message: 'Hello, I would like to discuss an engineering role.'
      }),
      env,
      waitUntil: promise => backgroundTasks.push(promise)
    });

    await Promise.all(backgroundTasks);

    expect(response.status).toBe(201);
    const body = (await response.json()) as { success: boolean; message: string };
    expect(body.success).toBe(true);
    expect(body.message).toContain('Jane Doe');

    expect(insertedRows).toHaveLength(1);
    expect(insertedRows[0]?.slice(0, 5)).toEqual([
      'Jane Doe',
      'jane@example.com',
      'Role\r\ninquiry',
      'Hello, I would like to discuss an engineering role.',
      '203.0.113.10'
    ]);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({
      Authorization: 'Bearer re_test_key',
      'Content-Type': 'application/json'
    });
    const sentPayload = JSON.parse(String(init?.body)) as {
      from: string;
      to: string[];
      reply_to: string;
      subject: string;
      text: string;
    };
    expect(sentPayload).toEqual({
      from: 'Portfolio <contact@sdyworks.com>',
      to: ['owner@example.com'],
      reply_to: 'jane@example.com',
      subject: '[Portfolio] Role inquiry',
      text: 'From: Jane Doe <jane@example.com>\n\nHello, I would like to discuss an engineering role.'
    });
  });

  it('still returns 201 when Resend fails after D1 persistence', async () => {
    const { db, insertedRows } = createMockDb({ recentCount: 0 });
    const backgroundTasks: Promise<unknown>[] = [];
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('Resend error', { status: 500 }));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await onRequestPost({
      request: createRequest({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Role inquiry',
        message: 'Hello, I would like to discuss an engineering role.'
      }),
      env: {
        DB: db,
        RESEND_API_KEY: 're_test_key',
        CONTACT_NOTIFY_TO: 'owner@example.com',
        CONTACT_NOTIFY_FROM: 'Portfolio <contact@sdyworks.com>'
      },
      waitUntil: promise => backgroundTasks.push(promise)
    });

    await Promise.all(backgroundTasks);

    expect(response.status).toBe(201);
    expect(insertedRows).toHaveLength(1);
    expect(errorSpy).toHaveBeenCalled();
  });

  it('returns 500 when the D1 DB binding is missing', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await onRequestPost({
      request: createRequest({
        name: 'Jane Doe',
        email: 'jane@example.com',
        subject: 'Role inquiry',
        message: 'Hello, I would like to discuss an engineering role.'
      }),
      env: {}
    });

    expect(response.status).toBe(500);
    expect(errorSpy).toHaveBeenCalled();
  });
});
