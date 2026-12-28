'use client';

import { useTranslations } from 'next-intl';
import { TagIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { useOverlayStore } from '@/store/overlayStore';
import CategoryTagsList from './CategoryTagsList';

interface Katehoriya {
  id: number;
  katehoriya: string;
  _count: { tsytaty: number };
}

interface CategoriesFilterButtonProps {
  katehoriyi: Katehoriya[];
  selected: number[];
}

export default function CategoriesFilterButton({
  katehoriyi,
  selected,
}: CategoriesFilterButtonProps) {
  const t = useTranslations('Quotes');
  const isMobile = useIsMobile();
  const openOverlay = useOverlayStore((s) => s.openOverlay);

  if (!isMobile) return null;

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() =>
        openOverlay(() => (
          <div className="p-4">
            <h2 className="text-lg font-semibold text-foreground mb-3">{t('categories')}</h2>
            <CategoryTagsList katehoriyi={katehoriyi} selected={selected} />
          </div>
        ))
      }
    >
      <TagIcon />
      {t('categories')}
      {selected.length > 0 && (
        <span className="ml-1 text-xs rounded-full bg-primary text-primary-foreground px-1.5">
          {selected.length}
        </span>
      )}
    </Button>
  );
}
