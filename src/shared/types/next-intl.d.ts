import type { Locale as AppLocale } from '.';

declare module 'next-intl' {
  interface AppConfig {
    Locale: AppLocale;
  }
}
