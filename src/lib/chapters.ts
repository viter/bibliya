import { prisma } from '@/lib/prisma';
import type { TextLang } from '@/lib/texts';
import type { KnyhaSlug } from '@/utils/knyhy';

export function getChapters(knyha: KnyhaSlug, lang: TextLang) {
  return prisma.bibliya.findMany({ where: { knyha, lang }, orderBy: { id: 'asc' } });
}
