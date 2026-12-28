import Image from 'next/image';
import { useTranslations } from 'next-intl';

import type { JSX } from 'react';
import type { Zavit } from '@/utils/knyhy';
import { ScrollArea } from './ui/scroll-area';

const img = {
  sz: '/sz.jpg',
  nz: '/nz.jpg',
};

export default function KnyhaCard({
  children,
  knyha,
}: Readonly<{
  children: React.ReactNode;
  knyha: Zavit;
}>): JSX.Element {
  const t = useTranslations('Testaments');

  return (
    <div className="flex flex-col h-[min(80vh,calc(100dvh-10rem))] max-h-245 lg:shadow-md w-full md:w-85 lg:w-120 xl:w-160 md:p-5 bg-card p-2 rounded-lg mb-5">
      <div className="flex items-center gap-7 shrink-0">
        <div className="bg-muted w-20 h-20 lg:w-30 lg:h-30 rounded-full p-1">
          <Image
            src={img[knyha]}
            width={80}
            height={200}
            alt={t(knyha)}
            className="rounded-full w-20 lg:w-30"
          />
        </div>
        <h2 className="text-center text-2xl lg:text-4xl font-bold text-foreground mb-3">
          {t(knyha)}
        </h2>
      </div>

      <div className="rounded-b-md flex-1 min-h-0">
        <ScrollArea className="h-full py-3">
          <div className="flex gap-7 lg:gap-12 text-base lg:text-lg">{children}</div>
        </ScrollArea>
      </div>
    </div>
  );
}
