export type Locale = (typeof locales)[number];

export const locales = ['de', 'en', 'es', 'fr', 'it', 'pt', 'uk'] as const;
export const defaultLocale: Locale = 'uk';

// Remembers the language picked in the language menu. The proxy reads it.
export const LOCALE_COOKIE = 'NEXT_LOCALE';

// Each language is named in that language, so its readers recognize it.
export const localeLabels: Record<Locale, { name: string; short: string }> = {
  de: { name: 'Deutsch', short: 'DE' },
  en: { name: 'English', short: 'EN' },
  es: { name: 'Español', short: 'ES' },
  fr: { name: 'Français', short: 'FR' },
  it: { name: 'Italiano', short: 'IT' },
  pt: { name: 'Português', short: 'PT' },
  uk: { name: 'Українська', short: 'УК' },
};

// Between chapter and verse in a reference: "Jn 3:16" in English, "Jn 3,16" in Spanish.
export const verseSeparators: Record<Locale, string> = {
  de: ',',
  en: ':',
  es: ',',
  fr: ',',
  it: ',',
  pt: ',',
  uk: ',',
};
