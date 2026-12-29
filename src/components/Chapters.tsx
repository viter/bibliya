import clsx from 'clsx';
import { decode } from 'html-entities';
import localFont from 'next/font/local';
import { Noto_Serif_Hebrew } from 'next/font/google';
import { Data } from '@/lib/types';
import { keepPunctuation, parseVerseLine, verseAnchorId } from '@/lib/verse';
import type { TextLang } from '@/lib/texts';
import type { KnyhaSlug } from '@/utils/knyhy';
import { forwardRef, TouchEventHandler } from 'react';
import TextCredit from './TextCredit';
import { ScrollArea } from './ui/scroll-area';

type ChaptersProps = {
  knyha: KnyhaSlug;
  text: TextLang;
  data: Data[];
  onTouchStart: TouchEventHandler<HTMLDivElement>;
  onTouchEnd: TouchEventHandler<HTMLDivElement>;
};

const arnoldFont = localFont({
  src: '../lib/fonts/Arnold_BocklinC_Initials.ttf',
  variable: '--font-arnold',
});

// Has the vowel points and cantillation marks, only downloaded for Hebrew text.
const hebrewFont = Noto_Serif_Hebrew({ subsets: ['hebrew'], preload: false });

// Marks that open a sentence go before the decorative initial: "¿" in Spanish, "« " in French, "(".
function splitInitial(verse: string): { opening: string; initial: string; rest: string } {
  const [, opening, initial, rest] = verse.match(/^((?:[¿¡(]|«\s)*)(.?)(.*)$/u) ?? [
    '',
    '',
    '',
    verse,
  ];
  return { opening, initial, rest };
}

// The initials font has no accented Latin capitals, so those are drawn as the plain letter.
// Not the umlauts: "Ü" is a letter of its own, so it falls back to another font instead.
function plainInitial(initial: string): string {
  return /[\u00C0-\u024F]/.test(initial) && !/[ÄÖÜ]/.test(initial)
    ? initial.normalize('NFD')[0]
    : initial;
}

const Chapters = forwardRef<HTMLDivElement, ChaptersProps>(function Chapters(
  { knyha, text, data, onTouchStart, onTouchEnd },
  ref,
) {
  // The initials font has no Greek or Hebrew letters, so those chapters start with plain text.
  const hasInitials = text !== 'el' && text !== 'he';

  return (
    <div className="flex-1 min-w-0">
      <div className="h-full text-justify text-card-foreground text-lg px-0 md:py-6 md:px-2 bg-card md:shadow-lg md:rounded-md md:mx-1">
        <ScrollArea
          className="h-full pr-3 md:px-4"
          id="tekst"
          ref={ref}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <TextCredit text={text} knyha={knyha} className="pt-4 md:pt-0" />
          {data.map((dataItem) => {
            const verses = decode(dataItem.text)
              .split(/\r\n|\r|\n/)
              .map((line) => parseVerseLine(keepPunctuation(line)))
              .filter((verse) => verse !== null)
              // the Septuagint has numbers without text, where that edition leaves a verse out
              .filter((verse) => verse.content !== '');

            const firstVerse = hasInitials ? verses[0] : undefined;
            const restVerses = hasInitials ? verses.slice(1) : verses;
            const { opening, initial, rest } = splitInitial(firstVerse?.content ?? '');
            const drawnInitial = plainInitial(initial);

            return (
              <div key={`${dataItem.id}r2`}>
                <div
                  id={`rozdil_${dataItem.id}`}
                  data-rozdil={parseInt(dataItem.rozdil, 10)}
                  className="rozdil"
                ></div>
                <h2 className="leading-normal  font-bold pt-6 pb-6 mb-0 ">
                  {decode(dataItem.rozdil)}
                </h2>
                <p
                  lang={text}
                  dir={text === 'he' ? 'rtl' : undefined}
                  className={clsx('mb-16', text === 'he' && [hebrewFont.className, 'text-2xl/12'])}
                >
                  {firstVerse && (
                    <span id={verseAnchorId(dataItem.id, firstVerse.num)}>
                      <span
                        data-initial={drawnInitial === initial ? undefined : drawnInitial}
                        className={clsx(
                          arnoldFont.variable,
                          'font-arnold',
                          'text-[38px]',
                          'text-red-500',
                          'dark:text-red-400',
                          'float-left',
                          'block',
                          'mr-2',
                          'mt-3',
                          drawnInitial !== initial && 'before:content-[attr(data-initial)]',
                        )}
                      >
                        {opening && <span className="font-serif">{opening}</span>}
                        {drawnInitial === initial ? (
                          initial
                        ) : (
                          // Keeps the accent when the text is copied or saved as a quote.
                          <span className="text-[0px]">{initial}</span>
                        )}
                      </span>
                      {rest.replace(' ', '\u00A0')}
                    </span>
                  )}
                  {restVerses.map((verse, index) => (
                    <span key={`${verse.num}_${index}`} id={verseAnchorId(dataItem.id, verse.num)}>
                      {' '}
                      <span className="text-primary font-bold" data-verse-num>
                        {verse.num}
                      </span>{' '}
                      {verse.content}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </ScrollArea>
      </div>
    </div>
  );
});

export default Chapters;
