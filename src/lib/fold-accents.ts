const LIGATURES: Record<string, string> = { œ: 'oe', Œ: 'oe', æ: 'ae', Æ: 'ae', ß: 'ss', ẞ: 'ss' };

/**
 * Lowercases, drops accents from Latin letters, and evens out ligatures and apostrophes, so
 * "corazon" finds "corazón", "coeur" finds "cœur" and "gross" finds "groß" like the database
 * search does. Cyrillic is left alone: "й" and "ї" are letters of their own.
 */
export function foldAccents(text: string): string {
  return text
    .normalize('NFC')
    .replace(/[œŒæÆßẞ]/g, (letter) => LIGATURES[letter])
    .replace(/[\u00C0-\u024F]/g, (letter) => letter.normalize('NFD')[0])
    .replace(/[‘’ʼ]/g, "'")
    .toLowerCase();
}

/** Splits `text` into pieces, marking those that match one of the words once both are folded. */
export function splitMatches(text: string, words: string[]): { text: string; match: boolean }[] {
  const original = text.normalize('NFC');
  let folded = '';
  // for each folded character, the position of the original one ("œ" folds into two)
  const positions: number[] = [];
  for (let i = 0; i < original.length; i++) {
    const letter = foldAccents(original[i]);
    folded += letter;
    for (let j = 0; j < letter.length; j++) positions.push(i);
  }

  const escaped = words
    .map((w) => foldAccents(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);
  const pieces: { text: string; match: boolean }[] = [];
  let end = 0;

  for (const found of folded.matchAll(new RegExp(escaped.join('|'), 'g'))) {
    const start = positions[found.index];
    pieces.push({ text: original.slice(end, start), match: false });
    end = positions[found.index + found[0].length - 1] + 1;
    pieces.push({ text: original.slice(start, end), match: true });
  }
  pieces.push({ text: original.slice(end), match: false });

  return pieces.filter((piece) => piece.text !== '');
}
