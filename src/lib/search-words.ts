import { foldAccents } from '@/lib/fold-accents';

// MySQL's full-text index leaves these words out: anything shorter than
// `innodb_ft_min_token_size`, and InnoDB's default stopwords (the shorter ones are covered
// by the length). One of them in a "+all +words" query makes it match nothing.
const MIN_WORD_LENGTH = 3;
const STOPWORDS = new Set(
  'about and are com for from how that the this und was what when where who will with www'.split(
    ' ',
  ),
);

function isIndexed(word: string): boolean {
  const bare = word.replace(/[^\p{L}\p{M}\p{N}]/gu, '').toLowerCase();
  return bare.length >= MIN_WORD_LENGTH && !STOPWORDS.has(bare);
}

/** Drops the words the database ignores, unless that would leave nothing to search for. */
export function searchableWords(words: string[]): string[] {
  const indexed = words.filter(isIndexed);
  return indexed.length > 0 ? indexed : words;
}

// Without punctuation, so "kingdom, of God" still counts as the phrase; the outer spaces
// keep "the son" from matching "the song".
function toPhrase(text: string): string {
  return ` ${foldAccents(text)
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim()} `;
}

/** Where a verse belongs in the results: 0 – exact phrase, 1 – every keyword, 2 – some, null – none. */
export function rankVerse(verse: string, words: string[], keywords: string[]): 0 | 1 | 2 | null {
  const folded = foldAccents(verse);
  const found = keywords.filter((word) => folded.includes(foldAccents(word))).length;

  if (found === 0) return null;
  if (words.length === 1 || toPhrase(verse).includes(toPhrase(words.join(' ')))) return 0;
  return found === keywords.length ? 1 : 2;
}
