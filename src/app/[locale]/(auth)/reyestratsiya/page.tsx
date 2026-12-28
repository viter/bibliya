import type { JSX } from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { RegisterForm } from '@/components/auth/RegisterForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth');

  return {
    title: t('signUpTitle'),
  };
}

export default function RegisterPage(): JSX.Element {
  return <RegisterForm />;
}
