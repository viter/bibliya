'use client';

import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { LogOutIcon, UserIcon } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { useMounted } from '@/lib/useMounted';

export default function UserMenu() {
  const t = useTranslations('Nav');
  const mounted = useMounted();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  if (!mounted) {
    return <div className="w-8 h-8 rounded-full bg-secondary" />;
  }

  if (!session) {
    return (
      <Link
        href="/uviyty"
        title={t('signIn')}
        className="flex w-8 h-8 bg-secondary items-center justify-center rounded-full hover:bg-accent hover:cursor-pointer"
      >
        <UserIcon className="text-foreground" />
      </Link>
    );
  }

  async function handleSignOut() {
    await authClient.signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      title={t('signOut', { name: session.user.name })}
      className="flex w-8 h-8 bg-secondary items-center justify-center rounded-full hover:bg-accent hover:cursor-pointer"
    >
      <LogOutIcon className="text-foreground" />
    </button>
  );
}
