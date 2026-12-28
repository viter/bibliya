import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { prismaAdapter } from '@better-auth/prisma-adapter';
import { prisma } from './prisma';
import { resend } from './mailer';
import { renderAuthEmail } from './auth-emails';

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'mysql',
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  advanced: {
    database: {
      generateId: 'serial',
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }, request) => {
      await resend.emails.send({
        from: process.env.EMAIL_FROM as string,
        replyTo: process.env.EMAIL_REPLY_TO,
        to: user.email,
        ...renderAuthEmail('resetPassword', { name: user.name, url, request }),
      });
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }, request) => {
      await resend.emails.send({
        from: process.env.EMAIL_FROM as string,
        replyTo: process.env.EMAIL_REPLY_TO,
        to: user.email,
        ...renderAuthEmail('verifyEmail', { name: user.name, url, request }),
      });
    },
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: false,
      },
    },
  },
  plugins: [nextCookies()],
});
