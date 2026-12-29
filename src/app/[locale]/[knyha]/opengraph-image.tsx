import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { OG_SIZE, renderOgImage } from '@/lib/og-image';
import { getKnyhaZavit, isKnyhaSlug } from '@/utils/knyhy';

export const alt = 'Святе Письмо · Holy Bible · Sagrada Biblia · Sainte Bible · Sacra Bibbia · Heilige Schrift · Bíblia Sagrada';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; knyha: string }>;
}) {
  const { locale: requested, knyha } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale });
  if (!isKnyhaSlug(knyha)) return renderOgImage(t('Site.name'), t('Site.translation'), locale);

  return renderOgImage(
    t(`Books.${knyha}.full`),
    `${t(`Testaments.${getKnyhaZavit(knyha)}`)} · ${t('Site.name')}`,
    locale,
  );
}
