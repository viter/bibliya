// Book slugs in display order, grouped as on the home page.
// The names live in messages/*.json under `Books`.
export const knyhySZ = [
  ['but', 'vyh', 'lev', 'chs', 'vtz'],
  ['nav', 'sud', 'rut', 'sam1', 'sam2', 'car1', 'car2', 'hr1', 'hr2', 'ezry', 'neem', 'tov', 'jdt', 'est', 'mak1', 'mak2'],
  ['iov', 'psal', 'pryp', 'prp', 'pisn', 'mudr', 'syr'],
  ['isaj', 'jer', 'pla', 'var', 'lyst', 'jez', 'dan', 'osija', 'joil', 'amos', 'avd', 'jona', 'mih', 'naum', 'avak', 'sof', 'agg', 'zah', 'mal'],
] as const;

export const knyhyNZ = [
  ['mat', 'mar', 'luk', 'ioan'],
  ['dij'],
  ['rym', 'kor1', 'kor2', 'gal', 'efes', 'fyl', 'kol', 'sol1', 'sol2', 'tym1', 'tym2', 'tyt', 'flm', 'evr'],
  ['jak'],
  ['pet1', 'pet2'],
  ['iva1', 'iva2', 'iva3'],
  ['jud'],
  ['odkr'],
] as const;

export type KnyhaSlug = (typeof knyhySZ)[number][number] | (typeof knyhyNZ)[number][number];
export type Zavit = 'sz' | 'nz';

const slugsSZ: KnyhaSlug[] = knyhySZ.flat();
const slugsNZ: KnyhaSlug[] = knyhyNZ.flat();

export const knyhaSlugs: KnyhaSlug[] = [...slugsSZ, ...slugsNZ];

export function isKnyhaSlug(slug: string): slug is KnyhaSlug {
  return (knyhaSlugs as string[]).includes(slug);
}

export function getKnyhaZavit(slug: KnyhaSlug): Zavit {
  return slugsSZ.includes(slug) ? 'sz' : 'nz';
}
