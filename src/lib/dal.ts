import { headers } from 'next/headers';
import { getLocale } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';
import { auth } from '@/lib/auth';

/**
 * Redirects to /uviyty (preserving the way back) unless a session exists.
 * Call at the top of any Server Component page that should be protected.
 */
export async function requireSession(redirectTo: string) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return redirect({
      href: { pathname: '/uviyty', query: { redirectTo } },
      locale: await getLocale(),
    });
  }

  return session;
}
