import type { JSX } from 'react';
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import DopomohaDe from '@/components/Dopomoha/DopomohaDe';
import DopomohaEn from '@/components/Dopomoha/DopomohaEn';
import DopomohaEs from '@/components/Dopomoha/DopomohaEs';
import DopomohaFr from '@/components/Dopomoha/DopomohaFr';
import DopomohaIt from '@/components/Dopomoha/DopomohaIt';
import DopomohaPt from '@/components/Dopomoha/DopomohaPt';
import DopomohaUk from '@/components/Dopomoha/DopomohaUk';
import type { Locale } from '@/i18n/config';
import { pageAlternates } from '@/lib/alternates';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Help');

  return {
    title: t('title'),
    description: t('description'),
    alternates: pageAlternates('/dopomoha', await getLocale()),
  };
}

// Long-form text, so each language is its own component instead of message keys.
const dopomoha: Record<Locale, () => JSX.Element> = {
  de: DopomohaDe,
  en: DopomohaEn,
  es: DopomohaEs,
  fr: DopomohaFr,
  it: DopomohaIt,
  pt: DopomohaPt,
  uk: DopomohaUk,
};

export default async function DopomohaPage(): Promise<JSX.Element> {
  const Dopomoha = dopomoha[await getLocale()];
  return <Dopomoha />;
}
