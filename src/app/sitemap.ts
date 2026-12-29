import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { languageUrls, localizedUrl } from '@/lib/alternates';
import { hasBook, originalTexts } from '@/lib/texts';
import { knyhaSlugs } from '@/utils/knyhy';

type Page = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> & { href: string };

const pages: Page[] = [
  { href: '/', changeFrequency: 'monthly', priority: 1 },
  { href: '/dopomoha', changeFrequency: 'yearly', priority: 0.3 },
  ...knyhaSlugs.map((slug): Page => ({
    href: `/${slug}`,
    changeFrequency: 'yearly',
    priority: 0.8,
  })),
  ...knyhaSlugs.flatMap((slug) =>
    originalTexts
      .filter((text) => hasBook(text, slug))
      .map((text): Page => ({
        href: `/${slug}/${text}`,
        changeFrequency: 'yearly',
        priority: 0.5,
      })),
  ),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ href, ...rest }) =>
    locales.map((locale) => ({
      url: localizedUrl(href, locale),
      ...rest,
      alternates: { languages: languageUrls(href) },
    })),
  );
}
