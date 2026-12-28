import type { JSX } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound(): JSX.Element {
  const t = useTranslations('NotFound');

  return (
    <div className="flex min-h-[calc(100dvh-2rem)] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-foreground text-3xl font-semibold">404</h1>
      <p className="text-muted-foreground">{t('text')}</p>
      <Link href="/" className="text-foreground underline underline-offset-4">
        {t('home')}
      </Link>
    </div>
  );
}
