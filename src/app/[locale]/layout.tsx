import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import '../globals.css';
import { Providers } from './providers';
import type { JSX } from 'react';
import { cn } from '@/lib/utils';
import { PALETTES, DEFAULT_PALETTE, PALETTE_STORAGE_KEY } from '@/lib/palettes';
import { CookieConsent } from '@/components/CookieConsent';
import RootOverlay from '@/components/RootOverlay';
import { routing } from '@/i18n/routing';
import { OG_LOCALES, SITE_URL } from '@/lib/site';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

const paletteKeys = JSON.stringify(PALETTES.map((p) => p.key));
const setPaletteScript = `(function(){try{var k=${paletteKeys};var s=localStorage.getItem('${PALETTE_STORAGE_KEY}');document.documentElement.setAttribute('data-palette',k.indexOf(s)!==-1?s:'${DEFAULT_PALETTE}');}catch(e){}})();`;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations('Site');
  const name = t('name');
  const description = t('description');

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: name,
      template: `%s — ${name}`,
    },
    description,
    openGraph: {
      type: 'website',
      siteName: name,
      locale: OG_LOCALES[locale],
      title: name,
      description,
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>): Promise<JSX.Element> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={cn(inter.className, 'h-screen')}>
        <script dangerouslySetInnerHTML={{ __html: setPaletteScript }} />
        <div className="md:max-w-190 lg:max-w-250 xl:max-w-7xl 2xl:max-w-350 relative md:mx-auto px-2 md:px-5">
          <NextIntlClientProvider>
            <Providers>
              {children}
              <RootOverlay />
            </Providers>
            <CookieConsent />
          </NextIntlClientProvider>
        </div>
      </body>
    </html>
  );
}
