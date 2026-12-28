import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import Knyha from '@/components/Knyha';
import { pageAlternates } from '@/lib/alternates';
import { prisma } from '@/lib/prisma';
import { OG_LOCALES } from '@/lib/site';
import { getKnyhaZavit, isKnyhaSlug, knyhaSlugs } from '@/utils/knyhy';

type KnyhaParams = {
  params: Promise<{ knyha: string }>;
};

// All books are prerendered at build time (needs the database); any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return knyhaSlugs.map((knyha) => ({ knyha }));
}

export async function generateMetadata(props: KnyhaParams): Promise<Metadata> {
  const { knyha } = await props.params;
  if (!isKnyhaSlug(knyha)) return {};

  const locale = await getLocale();
  const t = await getTranslations();
  const siteName = t('Site.name');
  const title = t(`Books.${knyha}.full`);

  // Each language has its own text, so each one is its own canonical page.
  const alternates = pageAlternates(`/${knyha}`, locale);
  const description = t('BookPage.description', {
    title,
    testament: t(`Testaments.${getKnyhaZavit(knyha)}`),
  });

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
    },
  };
}

export default async function KnyhaPage(props: KnyhaParams) {
  const params = await props.params;
  if (!isKnyhaSlug(params.knyha)) notFound();

  const data = await prisma.bibliya.findMany({
    where: {
      knyha: params.knyha,
      lang: await getLocale(),
    },
    orderBy: { id: 'asc' },
  });

  return <Knyha knyha={params.knyha} data={data} />;
}
