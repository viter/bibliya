import { defineRouting } from 'next-intl/routing';
import { defaultLocale, LOCALE_COOKIE, locales } from './config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Ukrainian keeps its existing URLs (/buttya), other locales are prefixed (/en/buttya).
  localePrefix: 'as-needed',
  // A URL without a prefix opens in the remembered language, else in the browser's one; if that
  // isn't Ukrainian, the proxy redirects to the prefixed URL. A prefixed URL always wins.
  localeDetection: true,
  localeCookie: { name: LOCALE_COOKIE },
  // hreflang links are in the page metadata and sitemap instead, see lib/alternates.ts.
  alternateLinks: false,
});
