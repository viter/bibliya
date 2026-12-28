import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from './config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Ukrainian keeps its existing URLs (/buttya), other locales are prefixed (/en/buttya).
  localePrefix: 'as-needed',
  // The URL alone decides the locale: no redirects based on a cookie or the browser language.
  localeDetection: false,
  localeCookie: false,
  // hreflang links are in the page metadata and sitemap instead, see lib/alternates.ts.
  alternateLinks: false,
});
