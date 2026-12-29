import type { Locale } from '@/i18n/config';

// The public origin of the site. Reuses the auth URL, which is already the
// production origin in every environment.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

export const OG_LOCALES: Record<Locale, string> = {
  uk: 'uk_UA',
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
  it: 'it_IT',
  de: 'de_DE',
  pt: 'pt_BR',
};
