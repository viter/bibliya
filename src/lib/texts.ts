import type { Locale } from '@/i18n/config';
import { getKnyhaZavit, type KnyhaSlug } from '@/utils/knyhy';

// Bible texts in the original languages and Latin. They have no interface of their own: every
// language of the site offers them next to its translation, at /<book>/<text>.
export const originalTexts = ['la', 'he', 'el'] as const;

export type OriginalText = (typeof originalTexts)[number];
/** Values of `bibliya.lang`. */
export type TextLang = Locale | OriginalText;

export const SEPTUAGINT_DOWNLOAD = '/septuagint-swete-1930.txt';

// Books of the Catholic Old Testament that are not in the Hebrew Bible.
const DEUTEROCANONICAL: KnyhaSlug[] = ['tov', 'jdt', 'mudr', 'syr', 'var', 'lyst', 'mak1', 'mak2'];

export function isOriginalText(text: string): text is OriginalText {
  return (originalTexts as readonly string[]).includes(text);
}

export function hasBook(text: OriginalText, knyha: KnyhaSlug): boolean {
  return text !== 'he' || (getKnyhaZavit(knyha) === 'sz' && !DEUTEROCANONICAL.includes(knyha));
}

/**
 * The edition behind a text. `masoretic` is the translated name of the Hebrew one
 * (`Texts.masoretic`); the others are called the same in every language.
 */
export function editionName(text: OriginalText, knyha: KnyhaSlug, masoretic: string): string {
  if (text === 'la') return 'Vulgata Clementina (1592)';
  if (text === 'he') return masoretic;
  return getKnyhaZavit(knyha) === 'nz' ? 'Nestle (1904)' : 'Septuaginta, H. B. Swete (1909–1930)';
}
