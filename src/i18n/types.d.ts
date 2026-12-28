import type messages from '../../messages/uk.json';
import type { Locale } from './config';

// Type-checks message keys and locales passed to next-intl.
declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
