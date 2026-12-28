'use client';

import { useLocale, useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import localFont from 'next/font/local';
import SearchBtn from './Search/SearchBtn';
import QuotesBtn from './QuotesBtn';
import PaletteSwitch from './PaletteSwitch';
import ThemeSwitch from './ThemeSwitch';
import LanguageSwitch from './LanguageSwitch';
import UserMenu from './auth/UserMenu';
import HelpBtn from './HelpBtn';
import FeedbackBtn from './FeedbackBtn';
import { Link, usePathname } from '@/i18n/navigation';

const evangelieFont = localFont({
  src: '../lib/fonts/Evangelie.ttf',
  variable: '--font-evangelie',
  preload: false,
});

export default function MainHeader() {
  const t = useTranslations('Site');
  const locale = useLocale();
  // Only the home page has the site name as its main heading; elsewhere the page's own <h1> wins.
  const Title = usePathname() === '/' ? 'h1' : 'p';

  return (
    <header className="md:flex justify-between items-center mb-2 md:mb-5">
      <Link href="/" className="text-center">
        <Title
          className={cn(
            evangelieFont.variable,
            // The Evangelie font lacks most Latin letters.
            locale === 'uk' ? 'font-evangelie' : 'font-serif',
            'text-foreground text-4xl md:text-6xl',
          )}
        >
          {t('name')}
        </Title>
        <p className="text-muted-foreground pl-1 mt-1 text-sm lg:text-base mb-2 md:mb-5">
          {t('translation')}
        </p>
      </Link>

      <div className="flex items-center justify-evenly gap-2">
        <SearchBtn />

        <QuotesBtn />
        <PaletteSwitch />
        <ThemeSwitch />
        <LanguageSwitch />
        <HelpBtn />
        <FeedbackBtn />
        <UserMenu />
      </div>
    </header>
  );
}
