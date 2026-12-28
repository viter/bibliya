import type { JSX } from 'react';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export const metadata: Metadata = {
  robots: { index: false },
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  const t = useTranslations('Site');

  return (
    <div className="flex min-h-[calc(100dvh-2rem)] items-center justify-center">
      <div className="w-full max-w-sm">
        <Link href="/" className="block text-center mb-8">
          <h1 className="text-foreground text-3xl font-semibold">{t('name')}</h1>
        </Link>
        {children}
      </div>
    </div>
  );
}
