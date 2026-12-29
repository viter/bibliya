import SearchPagination from '@/components/Search/SearchPagination';
import TextCredit from '@/components/TextCredit';
import { ScrollArea } from '@/components/ui/scroll-area';
import { splitMatches } from '@/lib/fold-accents';
import { prisma } from '@/lib/prisma';
import { Data } from '@/lib/types';
import { rankVerse, searchableWords } from '@/lib/search-words';
import { keepPunctuation, parseVerseLine, verseAnchorId } from '@/lib/verse';
import { isKnyhaSlug, knyhaSlugs } from '@/utils/knyhy';
import { Link, redirect } from '@/i18n/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

import type { JSX } from 'react';
import type { ReactNode } from 'react';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Search');

  return {
    title: t('title'),
    robots: { index: false },
  };
}

const VERSES_PER_PAGE = 50;

function highlightLine(line: string, words: string[]): ReactNode[] {
  return splitMatches(line, words).map(({ text, match }, i) =>
    match ? (
      <mark
        key={i}
        className="bg-yellow-200 dark:bg-yellow-800 text-accent-foreground rounded px-0.5"
      >
        {text}
      </mark>
    ) : (
      text
    ),
  );
}

interface SearchParamsProps {
  searchParams: Promise<{
    q?: string | string[] | undefined;
    zavit?: string | undefined;
    k?: string | string[] | undefined;
    storinka?: string | string[] | undefined;
  }>;
}

export default async function PoshukPage(props: SearchParamsProps): Promise<JSX.Element> {
  const searchParams = await props.searchParams;
  const { zavit } = searchParams;
  // repeated `q` params arrive as an array, use the first one
  const q = [searchParams.q].flat()[0]?.trim();
  // a single `k` param arrives as a string, multiple as an array
  const k = searchParams.k === undefined ? undefined : [searchParams.k].flat();

  // nothing to search for, show the main page
  const locale = await getLocale();
  const t = await getTranslations('Search');
  const tBooks = await getTranslations('Books');
  if (!q) return redirect({ href: '/', locale });

  // remove all unnecessary whitespaces
  const words = q.replace(/\s\s+/g, ' ').trim().split(' ');
  // "kingdom of God" would otherwise list every verse with "of" in it
  const keywords = searchableWords(words);

  const resultsIds: number[] = [];

  const results: {
    id: number;
    knyha: string;
    rozdil: string;
    text: string[];
    zavit: string;
  }[] = [];

  const phrases = [
    `"${words.join(' ')}"`, // search by the whole phrase
    `+${keywords.join(' +')}`, // search by all words in the phrase
    keywords.join(' '), // search by some words in the phrase
  ];

  for (const phrase of phrases) {
    const result = await getSearchResults(phrase, zavit, k);
    result.forEach((r) => {
      if (!resultsIds.includes(r.id)) {
        resultsIds.push(r.id);
        results.push({
          id: r.id,
          knyha: r.knyha,
          rozdil: r.rozdil,
          text: r.text.split(/\r\n|\r|\n/),
          zavit: r.zavit,
        });
      }
    });
  }

  async function getSearchResults(
    phrase: string,
    zavit: string | undefined,
    knyha: string[] | undefined,
  ) {
    const res = await prisma.bibliya.findMany({
      where: {
        lang: locale,
        text: {
          search: phrase,
        },
        ...(zavit ? { zavit } : {}),
        ...(knyha && knyha.length > 0 ? { knyha: { in: knyha } } : {}),
      },
    });

    return res as Data[];
  }

  // Bible order, so every page of the same search continues where the previous one ended.
  const bookOrder = (slug: string) => (knyhaSlugs as string[]).indexOf(slug);
  results.sort((a, b) => bookOrder(a.knyha) - bookOrder(b.knyha) || a.id - b.id);

  // Rank verse by verse: a chapter with the exact phrase also has verses with just one of the
  // words, and those belong further down. So a chapter can appear once per rank.
  // A full-text hit may have no line containing the literal words, so only keep lines we can show.
  const verses = results.flatMap(({ text, ...chapter }) =>
    text.map((line) => ({ chapter, line, rank: rankVerse(line, words, keywords) })),
  );
  const rankedVerses = [0, 1, 2].flatMap((rank) => verses.filter((v) => v.rank === rank));

  const pageCount = Math.max(1, Math.ceil(rankedVerses.length / VERSES_PER_PAGE));
  const requestedPage = Math.trunc(Number([searchParams.storinka].flat()[0])) || 1;
  const page = Math.min(Math.max(requestedPage, 1), pageCount);

  // group the verses of this page back under their chapters
  const groups: { key: string; chapter: (typeof verses)[number]['chapter']; lines: string[] }[] =
    [];
  for (const { chapter, line, rank } of rankedVerses.slice(
    (page - 1) * VERSES_PER_PAGE,
    page * VERSES_PER_PAGE,
  )) {
    const key = `${rank}_${chapter.id}`;
    const last = groups.at(-1);
    if (last?.key === key) last.lines.push(line);
    else groups.push({ key, chapter, lines: [line] });
  }

  const query = { q, ...(zavit && { zavit }), ...(k && { k }) };

  return (
    <div className="relative">
      <div className="lg:shadow-md w-full bg-card p-1 xl:p-10 2xl:p-15 rounded-lg h-[calc(100dvh-10rem)] overflow-hidden">
        <ScrollArea
          // a new page or search starts from the top
          key={JSON.stringify({ ...query, page })}
          className="h-full w-full pr-3"
          scrollbarClassName="opacity-0 data-[hovering]:opacity-100 data-[scrolling]:opacity-100"
        >
          <p className="text-center text-2xl mb-5">{t('results')}</p>
          {groups.length === 0 && (
            <p className="text-center text-muted-foreground">
              {t('noResults', { query: words.join(' ') })}
            </p>
          )}
          {groups.map(({ key, chapter, lines }) => (
            <div key={key} className="mb-10">
              <p className="text-xl font-semibold text-muted-foreground mb-2">
                {isKnyhaSlug(chapter.knyha) ? tBooks(`${chapter.knyha}.full`) : chapter.knyha}
              </p>
              <p className="italic text-md font-semibold mb-1">{chapter.rozdil}</p>
              {lines.map((line, i) => {
                const verse = parseVerseLine(line);
                const href = verse
                  ? `/${chapter.knyha}#${verseAnchorId(chapter.id, verse.num)}`
                  : `/${chapter.knyha}`;

                return (
                  <Link href={href} key={i} target="_blank" className="mb-1 block">
                    {highlightLine(keepPunctuation(line), keywords)}
                  </Link>
                );
              })}
            </div>
          ))}
          <SearchPagination page={page} pageCount={pageCount} query={query} />
          {groups.length > 0 && <TextCredit className="pb-4" />}
        </ScrollArea>
      </div>
    </div>
  );
}
