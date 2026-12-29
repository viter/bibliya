'use client';

import { useLocale, useTranslations } from 'next-intl';
import { CheckIcon } from 'lucide-react';
import { useAnchoredMenu } from '@/hooks/use-anchored-menu';
import { getPathname, usePathname } from '@/i18n/navigation';
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from '@/i18n/config';

const MENU_WIDTH = 176;
const ONE_YEAR = 60 * 60 * 24 * 365;

// Set before the page changes, so the proxy already sees the new choice.
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/**
 * Lists the current page in every language. Plain <a> links on purpose: the full page load
 * re-applies the saved palette to <html>, which a client-side language change would drop.
 */
export default function LanguageSwitch() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { open, setOpen, menuPos, wrapperRef } = useAnchoredMenu(MENU_WIDTH);

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        className="flex w-8 h-8 bg-secondary items-center justify-center rounded-full text-xs font-semibold text-foreground hover:bg-accent hover:cursor-pointer"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${t('language')}: ${localeLabels[locale].name}`}
        title={t('language')}
      >
        {localeLabels[locale].short}
      </button>
      {open && menuPos && (
        <ul
          style={{ ...menuPos, width: MENU_WIDTH }}
          className="fixed z-30 max-h-[60vh] overflow-y-auto rounded-md border border-border bg-popover p-1 shadow-lg"
        >
          {locales.map((item) => (
            <li key={item}>
              <a
                href={getPathname({ href: pathname, locale: item })}
                lang={item}
                hrefLang={item}
                aria-current={item === locale ? 'true' : undefined}
                onClick={(e) => {
                  setOpen(false);
                  rememberLocale(item);
                  if (item === locale) e.preventDefault();
                }}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-popover-foreground hover:bg-accent"
              >
                <span className="flex-1 text-left">{localeLabels[item].name}</span>
                {item === locale && <CheckIcon className="size-3.5 shrink-0" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
