import type { JSX } from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth');

  return {
    title: t('resetTitle'),
  };
}

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage(
  props: ResetPasswordPageProps,
): Promise<JSX.Element> {
  const { token } = await props.searchParams;

  return <ResetPasswordForm token={token} />;
}
