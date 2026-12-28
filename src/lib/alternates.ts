import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { getPathname } from '@/i18n/navigation';
import { SITE_URL } from '@/lib/site';

export function localizedUrl(href: string, locale: Locale): string {
  const pathname = getPathname({ href, locale });
  return pathname === '/' ? SITE_URL : `${SITE_URL}${pathname}`;
}

/** hreflang links: every language version of a page, plus the default one. */
export function languageUrls(href: string): Record<Locale | 'x-default', string> {
  const urls = Object.fromEntries(
    locales.map((locale) => [locale, localizedUrl(href, locale)]),
  ) as Record<Locale, string>;

  return { ...urls, 'x-default': urls[defaultLocale] };
}

/** Canonical and hreflang metadata for an indexable page. */
export function pageAlternates(href: string, locale: Locale) {
  return { canonical: localizedUrl(href, locale), languages: languageUrls(href) };
}
