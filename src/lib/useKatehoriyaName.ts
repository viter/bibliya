import { useTranslations } from 'next-intl';
import { BEZ_KATEHORIYI } from '@/lib/constants';

/** The built-in "uncategorized" category is stored in Ukrainian, so translate it for display. */
export function useKatehoriyaName(): (name: string) => string {
  const t = useTranslations('Quotes');
  return (name) => (name === BEZ_KATEHORIYI ? t('uncategorized') : name);
}
