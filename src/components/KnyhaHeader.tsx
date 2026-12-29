import { useTranslations } from 'next-intl';
import ContentsButton from '@/components/ContentsButton';
import HomeButton from '@/components/HomeButton';
import type { TextLang } from '@/lib/texts';
import type { KnyhaSlug } from '@/utils/knyhy';
import ThemeSwitch from './ThemeSwitch';
import LanguageSwitch from './LanguageSwitch';
import PaletteSwitch from './PaletteSwitch';
import TextSwitch from './TextSwitch';
import SearchBtn from './Search/SearchBtn';
import QuotesBtn from './QuotesBtn';
import UserMenu from './auth/UserMenu';
import HelpBtn from './HelpBtn';
import FeedbackBtn from './FeedbackBtn';

type KnyhaHeaderProps = {
  knyha: KnyhaSlug;
  text: TextLang;
  onClick: () => void;
};

export default function KnyhaHeader({ knyha, text, onClick }: KnyhaHeaderProps) {
  const t = useTranslations('Books');

  return (
    <>
      <div className="z-10 w-full shrink-0 bg-transparent py-2 lg:py-4 px-5 mb-5">
        <div className="flex">
          <ContentsButton handleClick={onClick} />
          <HomeButton />
          <h1 className="w-full text-center font-bold text-foreground text-2xl lg:text-3xl">
            {t(`${knyha}.full`)}
          </h1>
          <div className="flex items-center gap-1">
            <SearchBtn />
            <TextSwitch knyha={knyha} text={text} />
            <QuotesBtn />
            <div className="hidden md:flex items-center gap-1">
              <PaletteSwitch />
              <ThemeSwitch />
              <LanguageSwitch />
              <HelpBtn />
              <FeedbackBtn />
              <UserMenu />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
