interface Palette {
  key: string;
  swatch: string;
  swatchDark: string;
}

// The names live in messages/*.json under `Palettes`.
export const PALETTES = [
  { key: 'parchment', swatch: '#8b5e34', swatchDark: '#c9a26b' },
  { key: 'slate', swatch: '#3e5c76', swatchDark: '#7fa6c9' },
  { key: 'forest', swatch: '#3f6e52', swatchDark: '#7fa98b' },
  { key: 'verdigris', swatch: '#3f7d72', swatchDark: '#6bbca9' },
  { key: 'midnight', swatch: '#1f3a5f', swatchDark: '#5b8fc9' },
  { key: 'byzantine', swatch: '#7a1f2b', swatchDark: '#c9a227' },
  { key: 'indigo', swatch: '#4b3f78', swatchDark: '#9683c9' },
  { key: 'rose', swatch: '#9c5257', swatchDark: '#cf8f8f' },
  { key: 'ink', swatch: '#3a3a36', swatchDark: '#c9c7bf' },
  { key: 'olive', swatch: '#6b7a3f', swatchDark: '#a6b56a' },
] as const satisfies readonly Palette[];

export const DEFAULT_PALETTE = 'midnight';
export const PALETTE_STORAGE_KEY = 'bibliya-palette';
