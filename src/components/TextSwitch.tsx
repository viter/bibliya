'use client';

import type { MouseEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { BookOpenTextIcon, CheckIcon } from 'lucide-react';
import { useAnchoredMenu } from '@/hooks/use-anchored-menu';
import { localeLabels } from '@/i18n/config';
import { getPathname } from '@/i18n/navigation';
import { editionName, hasBook, isOriginalText, originalTexts, type TextLang } from '@/lib/texts';
import type { KnyhaSlug } from '@/utils/knyhy';

const MENU_WIDTH = 272;
// How far down the page a chapter may start and still count as the one being read.
const READING_LINE = 200;

function currentChapter(): string | undefined {
  const chapters = [...document.querySelectorAll<HTMLElement>('.rozdil')];
  return chapters.findLast((el) => el.getBoundingClientRect().top < READING_LINE)?.dataset.rozdil;
}

/** Opens the same chapter in the site's translation, Latin, Hebrew or Greek. */
export default function TextSwitch({ knyha, text }: { knyha: KnyhaSlug; text: TextLang }) {
  const t = useTranslations();
  const locale = useLocale();
  const { open, setOpen, menuPos, wrapperRef } = useAnchoredMenu(MENU_WIDTH);

  const items = [
    {
      text: locale as TextLang,
      name: localeLabels[locale].name,
      edition: t('Site.translation'),
      href: `/${knyha}`,
    },
    ...originalTexts
      .filter((item) => hasBook(item, knyha))
      .map((item) => ({
        text: item as TextLang,
        name: t(`Texts.${item}`),
        edition: editionName(item, knyha, t('Texts.masoretic')),
        href: `/${knyha}/${item}`,
      })),
  ];
  const currentName = isOriginalText(text) ? t(`Texts.${text}`) : localeLabels[text].name;

  function handleClick(e: MouseEvent<HTMLAnchorElement>, isCurrent: boolean) {
    setOpen(false);
    if (isCurrent) {
      e.preventDefault();
      return;
    }
    const chapter = currentChapter();
    if (chapter && chapter !== '1') e.currentTarget.hash = `rozdil-${chapter}`;
  }

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        type="button"
        className="flex h-8 items-center gap-2 rounded-full bg-secondary px-1.5 text-secondary-foreground hover:bg-accent cursor-pointer lg:px-3"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${t('Texts.label')}: ${currentName}`}
        title={t('Texts.label')}
      >
        <BookOpenTextIcon className="size-5" />
        <span className="hidden lg:block">{currentName}</span>
      </button>
      {open && menuPos && (
        <ul
          style={{ ...menuPos, width: MENU_WIDTH }}
          className="fixed z-30 max-h-[60vh] overflow-y-auto rounded-md border border-border bg-popover p-1 shadow-lg"
        >
          {items.map((item) => (
            <li key={item.text}>
              <a
                href={getPathname({ href: item.href, locale })}
                aria-current={item.text === text ? 'true' : undefined}
                onClick={(e) => handleClick(e, item.text === text)}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-popover-foreground hover:bg-accent"
              >
                <span className="flex-1 text-left">
                  {item.name}
                  <span className="block text-xs text-muted-foreground">{item.edition}</span>
                </span>
                {item.text === text && <CheckIcon className="size-3.5 shrink-0" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
