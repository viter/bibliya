import type { ComponentProps, JSX } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

interface SearchPaginationProps {
  page: number;
  pageCount: number;
  /** Search parameters to keep when moving between pages. */
  query: Record<string, string | string[]>;
}

const itemClass =
  'flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-sm hover:bg-accent';

/** The first and last pages and the current one with its neighbors, e.g. 1 … 4 5 6 … 20. */
function visiblePages(page: number, pageCount: number): number[] {
  return [...new Set([1, page - 1, page, page + 1, pageCount])].filter(
    (n) => n >= 1 && n <= pageCount,
  );
}

export default function SearchPagination({
  page,
  pageCount,
  query,
}: SearchPaginationProps): JSX.Element | null {
  const t = useTranslations('Search');
  if (pageCount <= 1) return null;

  const linkTo = (n: number): Pick<ComponentProps<typeof Link>, 'href' | 'prefetch'> => ({
    href: { pathname: '/poshuk', query: n === 1 ? query : { ...query, storinka: String(n) } },
    // every page repeats the whole search, so don't load them ahead of time
    prefetch: false,
  });

  return (
    <nav aria-label={t('pages')} className="flex flex-wrap items-center justify-center gap-1 pb-4">
      {page > 1 && (
        <Link
          {...linkTo(page - 1)}
          rel="prev"
          aria-label={t('previousPage')}
          title={t('previousPage')}
          className={itemClass}
        >
          <ChevronLeftIcon className="size-4" />
        </Link>
      )}
      {visiblePages(page, pageCount).map((n, i, pages) => (
        <span key={n} className="flex items-center gap-1">
          {i > 0 && n - pages[i - 1] > 1 && <span className="text-muted-foreground">…</span>}
          <Link
            {...linkTo(n)}
            aria-label={t('page', { page: String(n) })}
            aria-current={n === page ? 'page' : undefined}
            className={cn(
              itemClass,
              n === page && 'bg-primary text-primary-foreground hover:bg-primary',
            )}
          >
            {n}
          </Link>
        </span>
      ))}
      {page < pageCount && (
        <Link
          {...linkTo(page + 1)}
          rel="next"
          aria-label={t('nextPage')}
          title={t('nextPage')}
          className={itemClass}
        >
          <ChevronRightIcon className="size-4" />
        </Link>
      )}
    </nav>
  );
}
