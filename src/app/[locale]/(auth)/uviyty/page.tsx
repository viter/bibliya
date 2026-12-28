import type { JSX } from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { LoginForm } from '@/components/auth/LoginForm';
import { safeRedirectPath } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth');

  return {
    title: t('signInTitle'),
  };
}

interface LoginPageProps {
  searchParams: Promise<{ redirectTo?: string }>;
}

export default async function LoginPage(props: LoginPageProps): Promise<JSX.Element> {
  const { redirectTo } = await props.searchParams;

  return <LoginForm redirectTo={safeRedirectPath(redirectTo)} />;
}
