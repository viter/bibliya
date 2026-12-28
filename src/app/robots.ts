import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { getPathname } from '@/i18n/navigation';
import { SITE_URL } from '@/lib/site';

const PRIVATE_PATHS = [
  '/poshuk',
  '/tsytaty',
  '/uviyty',
  '/reyestratsiya',
  '/zabuly-parol',
  '/skynuty-parol',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        ...locales.flatMap((locale) =>
          PRIVATE_PATHS.map((href) => getPathname({ href, locale })),
        ),
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
