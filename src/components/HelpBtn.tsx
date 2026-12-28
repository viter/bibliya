import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CircleHelpIcon } from 'lucide-react';

export default function HelpBtn() {
  const t = useTranslations('Nav');
  return (
    <Link
      href="/dopomoha"
      title={t('help')}
      className="flex w-8 h-8 bg-secondary items-center justify-center rounded-full hover:bg-accent hover:cursor-pointer"
    >
      <CircleHelpIcon className="h-5 w-5 text-foreground" />
    </Link>
  );
}
