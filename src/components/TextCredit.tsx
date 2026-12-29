import type { JSX, ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { editionName, isOriginalText, SEPTUAGINT_DOWNLOAD, type TextLang } from '@/lib/texts';
import { cn } from '@/lib/utils';
import { getKnyhaZavit, type KnyhaSlug } from '@/utils/knyhy';

function CreditLink({ href, rel, children }: { href: string; rel?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel={cn(rel, 'noopener')}
      className="underline underline-offset-2 hover:text-foreground"
    >
      {children}
    </a>
  );
}

// Required by CC BY 4.0, in the words the publisher asks for.
function FigueiredoCredit() {
  return (
    <>
      Bíblia Figueiredo, edição Toma e Lê (
      <CreditLink href="https://tomaele.com.br">tomaele.com.br</CreditLink>). Licença{' '}
      <CreditLink href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" rel="license">
        CC BY 4.0
      </CreditLink>
      . Numeração adaptada.
    </>
  );
}

// The digital text is under the GPL: name its source, say it was changed, offer the result.
function SeptuagintCredit({ edition }: { edition: string }) {
  const t = useTranslations('Texts');

  return (
    <>
      {edition}.{' '}
      <CreditLink href="https://github.com/eliranwong/LXX-Swete-1930">LXX-Swete-1930</CreditLink>{' '}
      (Pasquale Amicarelli, Eliran Wong),{' '}
      <CreditLink href="/gpl-3.0.txt" rel="license">
        GPL-3.0
      </CreditLink>
      . {t('modified')} <CreditLink href={SEPTUAGINT_DOWNLOAD}>{t('download')}</CreditLink>
    </>
  );
}

interface TextCreditProps {
  /** Defaults to the translation in the site's current language. */
  text?: TextLang;
  /** The open book: Greek has a different source in each testament. */
  knyha?: KnyhaSlug;
  className?: string;
}

/** Names the source of a Bible text, or nothing for a translation whose license needs no credit. */
export default function TextCredit({
  text,
  knyha,
  className,
}: TextCreditProps): JSX.Element | null {
  const t = useTranslations('Texts');
  const locale = useLocale();
  const shown = text ?? locale;

  let credit: ReactNode = null;
  if (shown === 'pt') credit = <FigueiredoCredit />;
  else if (knyha && isOriginalText(shown)) {
    const edition = editionName(shown, knyha, t('masoretic'));
    credit =
      shown === 'el' && getKnyhaZavit(knyha) === 'sz' ? (
        <SeptuagintCredit edition={edition} />
      ) : (
        edition
      );
  }
  if (!credit) return null;

  return <p className={cn('text-left text-xs text-muted-foreground', className)}>{credit}</p>;
}
