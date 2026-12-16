import { defineRouting } from 'next-intl/routing';
import { LOCALES } from '../../constants/enums';

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: 'ru',
  localePrefix: 'always',
});
