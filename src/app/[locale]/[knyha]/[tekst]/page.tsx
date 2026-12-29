import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import Knyha from '@/components/Knyha';
import { pageAlternates } from '@/lib/alternates';
import { getChapters } from '@/lib/chapters';
import { OG_SIZE } from '@/lib/og-image';
import { OG_LOCALES } from '@/lib/site';
import { editionName, hasBook, isOriginalText, originalTexts } from '@/lib/texts';
import { isKnyhaSlug, knyhaSlugs } from '@/utils/knyhy';

type TekstParams = {
  params: Promise<{ knyha: string; tekst: string }>;
};

// Like the translations, all of these are prerendered at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return knyhaSlugs.flatMap((knyha) =>
    originalTexts.filter((tekst) => hasBook(tekst, knyha)).map((tekst) => ({ knyha, tekst })),
  );
}

export async function generateMetadata(props: TekstParams): Promise<Metadata> {
  const { knyha, tekst } = await props.params;
  if (!isKnyhaSlug(knyha) || !isOriginalText(tekst)) return {};

  const locale = await getLocale();
  const t = await getTranslations();
  const siteName = t('Site.name');
  const title = `${t(`Books.${knyha}.full`)} — ${t(`Texts.${tekst}`)}`;
  const description = `${title}. ${editionName(tekst, knyha, t('Texts.masoretic'))}.`;
  const alternates = pageAlternates(`/${knyha}/${tekst}`, locale);

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: 'website',
      siteName,
      locale: OG_LOCALES[locale],
      title: `${title} — ${siteName}`,
      description,
      url: alternates.canonical,
      // the book's own share image, which nested pages do not inherit
      images: [{ url: `/${locale}/${knyha}/opengraph-image`, ...OG_SIZE }],
    },
  };
}

export default async function TekstPage(props: TekstParams) {
  const { knyha, tekst } = await props.params;
  if (!isKnyhaSlug(knyha) || !isOriginalText(tekst) || !hasBook(tekst, knyha)) notFound();

  return <Knyha knyha={knyha} text={tekst} data={await getChapters(knyha, tekst)} />;
}
