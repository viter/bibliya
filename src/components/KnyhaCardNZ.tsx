import { useTranslations } from 'next-intl';
import KnyhaCard from './KnyhaCard';
import { Link } from '@/i18n/navigation';
import { knyhyNZ } from '@/utils/knyhy';

export default function KnyhaCardNZ() {
  const t = useTranslations('BookGroups');
  const tBooks = useTranslations('Books');

  return (
    <KnyhaCard knyha="nz">
      <div>
        <h3 className="text-foreground font-bold">{t('gospels')}</h3>
        <ul className="text-card-foreground pl-5 pb-3">
          {knyhyNZ[0].map((slug) => (
            <li key={slug} className="hover:bg-accent px-2 rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="text-foreground font-bold pb-3">
          {knyhyNZ[1].map((slug) => (
            <li key={slug} className="hover:bg-accent rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="text-foreground font-bold">{t('letters')}</h3>
        <h4 className="text-foreground ml-3 italic">{t('paul')}</h4>
        <ul className="text-card-foreground pl-6 pb-3">
          {knyhyNZ[2].map((slug) => (
            <li key={slug} className="hover:bg-accent px-2 rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul className="text-card-foreground ml-3 pb-3 italic">
          {knyhyNZ[3].map((slug) => (
            <li key={slug} className="hover:bg-accent rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <h4 className="text-foreground ml-3 italic">{t('peter')}</h4>
        <ul className="text-card-foreground pl-6 pb-3">
          {knyhyNZ[4].map((slug) => (
            <li key={slug} className="hover:bg-accent rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <h4 className="text-foreground ml-3 italic">{t('john')}</h4>
        <ul className="text-card-foreground pl-6 pb-3">
          {knyhyNZ[5].map((slug) => (
            <li key={slug} className="hover:bg-accent px-2 rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="text-card-foreground pl-3 pb-3 italic">
          {knyhyNZ[6].map((slug) => (
            <li key={slug} className="hover:bg-accent px-2 rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="text-foreground font-bold pb-3">
          {knyhyNZ[7].map((slug) => (
            <li key={slug} className="hover:bg-accent px-2 rounded-sm">
              <Link href={`/${slug}`} scroll={false}>
                {tBooks(`${slug}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </KnyhaCard>
  );
}
