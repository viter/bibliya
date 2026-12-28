'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import { resend } from './mailer';

const FEEDBACK_TO = 'bibliya.in.ua@gmail.com';
// Humans need at least a few seconds to type a message; bots submit instantly.
const MIN_FILL_MS = 3000;

const feedbackSchema = z.object({
  name: z.string().trim().max(100, 'invalid'),
  email: z.union([z.literal(''), z.email('invalidEmail')]),
  message: z
    .string()
    .trim()
    .min(10, 'messageTooShort')
    .max(5000, 'messageTooLong'),
  website: z.string(), // honeypot, must stay empty
  startedAt: z.number(),
  token: z.string(),
});

// Keys of `Feedback.errors` in messages/*.json, translated by the client.
type ValidationError = 'invalid' | 'invalidEmail' | 'messageTooShort' | 'messageTooLong';
type FeedbackError = ValidationError | 'robotCheckFailed' | 'sendFailed';

export type FeedbackInput = z.input<typeof feedbackSchema>;

function toValidationError(message: string): ValidationError {
  switch (message) {
    case 'invalidEmail':
    case 'messageTooShort':
    case 'messageTooLong':
      return message;
    default:
      return 'invalid';
  }
}

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = (await res.json()) as { success: boolean };
    return data.success;
  } catch {
    return false;
  }
}

export async function sendFeedback(input: FeedbackInput): Promise<{ error?: FeedbackError }> {
  const parsed = feedbackSchema.safeParse(input);
  if (!parsed.success) return { error: toValidationError(parsed.error.issues[0].message) };

  const { name, email, message, website, startedAt, token } = parsed.data;

  // Pretend success to bots so they don't learn what tripped them.
  if (website || Date.now() - startedAt < MIN_FILL_MS) return {};

  const headerList = await headers();
  const ip = headerList.get('cf-connecting-ip') ?? headerList.get('x-forwarded-for')?.split(',')[0].trim() ?? null;

  if (!(await verifyTurnstile(token, ip))) {
    return { error: 'robotCheckFailed' };
  }

  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM as string,
    to: FEEDBACK_TO,
    replyTo: email || undefined,
    subject: `Відгук — Святе Письмо${name ? ` (${name})` : ''}`,
    text: [`Ім'я: ${name || '—'}`, `Email: ${email || '—'}`, '', message].join('\n'),
  });

  if (error) return { error: 'sendFailed' };
  return {};
}
