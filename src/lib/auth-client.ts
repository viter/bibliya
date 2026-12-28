import { createAuthClient } from 'better-auth/react';
import { LOCALE_HEADER } from '@/lib/constants';

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  fetchOptions: {
    // Lets the server send emails in the language of the current page.
    onRequest(context) {
      if (typeof document !== 'undefined') {
        context.headers.set(LOCALE_HEADER, document.documentElement.lang);
      }
    },
  },
});
