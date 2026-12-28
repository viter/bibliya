'use client';

import { useTranslations } from 'next-intl';
import { PlusIcon } from 'lucide-react';
import { useOverlayStore } from '@/store/overlayStore';
import CategoryForm from './CategoryForm';

export default function AddCategoryButton() {
  const t = useTranslations('Quotes');
  const openOverlay = useOverlayStore((s) => s.openOverlay);

  return (
    <button
      type="button"
      onClick={() => openOverlay(() => <CategoryForm />)}
      className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer mt-2"
    >
      <PlusIcon className="size-4" />
      {t('addCategory')}
    </button>
  );
}
