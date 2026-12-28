'use client';

import { useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Button } from '@/components/ui/button';

const CONSENT_STORAGE_KEY = 'cookie-consent';
const GA_ID = 'G-PQBFFCK5FQ';

type Consent = 'granted' | 'denied';
// undefined = not yet read from localStorage (server render / pre-hydration paint),
// distinct from null (read, and no decision was stored yet)
type ConsentState = Consent | null | undefined;

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): ConsentState {
  const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
  return stored === 'granted' || stored === 'denied' ? stored : null;
}

function getServerSnapshot(): ConsentState {
  return undefined;
}

function setConsent(value: Consent) {
  localStorage.setItem(CONSENT_STORAGE_KEY, value);
  listeners.forEach((listener) => listener());
}

export function CookieConsent() {
  const t = useTranslations('Cookies');
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const choose = (value: Consent) => {
    setConsent(value);
  };

  return (
    <>
      {consent === 'granted' && <GoogleAnalytics gaId={GA_ID} />}
      {consent === null && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex flex-col gap-3 border-t border-border bg-card p-4 shadow-2xl sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-card-foreground">
            {t('text')}
          </p>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="sm" onClick={() => choose('denied')}>
              {t('decline')}
            </Button>
            <Button size="sm" onClick={() => choose('granted')}>
              {t('accept')}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
