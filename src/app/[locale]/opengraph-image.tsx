import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { OG_SIZE, renderOgImage } from '@/lib/og-image';

export const alt = 'Святе Письмо · Holy Bible · Sagrada Biblia · Sainte Bible · Sacra Bibbia · Heilige Schrift · Bíblia Sagrada';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: 'Site' });

  return renderOgImage(t('name'), t('translation'), locale);
}
