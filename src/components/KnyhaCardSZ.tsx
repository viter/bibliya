import { useTranslations } from 'next-intl';
import KnyhaCard from './KnyhaCard';
import { Link } from '@/i18n/navigation';
import { knyhySZ } from '@/utils/knyhy';

export default function KnyhaCardSZ() {
  const t = useTranslations('BookGroups');
  const tBooks = useTranslations('Books');

  return (
    <KnyhaCard knyha="sz">
      <div>
        <h3 className="text-foreground font-bold">{t('pentateuch')}</h3>
        <ul className="text-card-foreground pl-5 pb-3">
          {knyhySZ[0].map((slug) => (
            <Link key={slug} href={`/${slug}`} scroll={false}>
              <li className="hover:bg-accent px-2 rounded-md">
                {tBooks(`${slug}.title`)}
              </li>
            </Link>
          ))}
        </ul>

        <h3 className="text-foreground font-bold">{t('historical')}</h3>
        <ul className="text-card-foreground pl-5 pb-3">
          {knyhySZ[1].map((slug) => (
            <Link key={slug} href={`/${slug}`} scroll={false}>
              <li className="hover:bg-accent px-2 rounded-md">
                {tBooks(`${slug}.title`)}
              </li>
            </Link>
          ))}
        </ul>

        <h3 className="text-foreground font-bold">{t('poetic')}</h3>
        <ul className="text-card-foreground pl-5 pb-3">
          {knyhySZ[2].map((slug) => (
            <Link key={slug} href={`/${slug}`} scroll={false}>
              <li className="hover:bg-accent px-2 rounded-md">
                {tBooks(`${slug}.title`)}
              </li>
            </Link>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-foreground font-bold">{t('prophets')}</h3>
        <ul className="text-card-foreground pl-5 pb-3">
          {knyhySZ[3].map((slug) => (
            <Link key={slug} href={`/${slug}`} scroll={false}>
              <li className="hover:bg-accent px-2 rounded-md">
                {tBooks(`${slug}.title`)}
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </KnyhaCard>
  );
}
