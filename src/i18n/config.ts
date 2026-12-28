export type Locale = (typeof locales)[number];

export const locales = ['en', 'es', 'fr', 'uk'] as const;
export const defaultLocale: Locale = 'uk';

// Each language is named in that language, so its readers recognize it.
export const localeLabels: Record<Locale, { name: string; short: string }> = {
  en: { name: 'English', short: 'EN' },
  es: { name: 'Español', short: 'ES' },
  fr: { name: 'Français', short: 'FR' },
  uk: { name: 'Українська', short: 'УК' },
};

// Between chapter and verse in a reference: "Jn 3:16" in English, "Jn 3,16" in Spanish.
export const verseSeparators: Record<Locale, string> = { en: ':', es: ',', fr: ',', uk: ',' };
