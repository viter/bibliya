import type { JSX } from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth');

  return {
    title: t('forgotTitle'),
  };
}

export default function ForgotPasswordPage(): JSX.Element {
  return <ForgotPasswordForm />;
}
