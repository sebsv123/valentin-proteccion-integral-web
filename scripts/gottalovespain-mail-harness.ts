import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { leadEmailSchema } from '../lib/server/lead-email-schemas.ts';
import { sendLeadEmail, LeadEmailBlockedError, LeadEmailConfigError, LeadEmailDeliveryError } from '../lib/server/send-lead-email.ts';
import * as bodyReader from '../lib/server/read-limited-json.ts';

// Exercise the actual API, server schema, mail formatter and delivery acceptance.
// This injected transport records the final message in memory; no SMTP exists.
export function mailHarness() {
  const messages: Array<{ text: string; html: string; to: string }> = [];
  const exports: { POST?: (request: Request) => Promise<Response> } = {};
  const env = { NODE_ENV: 'test', SMTP_HOST: 'smtp.example.test', SMTP_PORT: '465', SMTP_SECURE: 'true', SMTP_USER: 'sender@example.test', SMTP_APP_PASSWORD: 'fake-test-only', CONTACT_LEADS_EMAIL: 'sink@example.test' } as NodeJS.ProcessEnv;
  const code = ts.transpileModule(readFileSync(new URL('../app/api/leads/route.ts', import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  runInNewContext(code, { exports, require: (name: string) => {
    if (name === 'next/server') return { NextResponse: { json: (body: unknown, init?: ResponseInit) => Response.json(body, init) } };
    if (name === '@/lib/server/lead-email-schemas') return { leadEmailSchema };
    if (name === '@/lib/server/read-limited-json') return bodyReader;
    if (name === '@/lib/server/send-lead-email') return {
      LeadEmailBlockedError, LeadEmailConfigError, LeadEmailDeliveryError,
      sendLeadEmail: (payload: Parameters<typeof sendLeadEmail>[0]) => sendLeadEmail(payload, { env, transport: { sendMail: async (message) => { messages.push(message as unknown as typeof messages[number]); return { accepted: ['sink@example.test'], rejected: [], messageId: 'in-memory-only' }; } } }),
    };
    throw new Error(`Unmocked import: ${name}`);
  } });
  return { POST: exports.POST!, messages };
}
