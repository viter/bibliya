import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = handleLocale(request);

  // next-intl would remember the language of every page visited. Only the language menu should:
  // opening someone's link to a German page isn't choosing German.
  response.headers.delete('set-cookie');
  response.headers.delete('x-middleware-set-cookie');

  return response;
}

export const config = {
  // Skip API routes, Next.js internals, generated OG images and files with an extension.
  matcher: '/((?!api/|_next/|_vercel/|.*opengraph-image|.*\\..*).*)',
};
