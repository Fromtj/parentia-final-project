import type { ContentText, Locale } from '../types';

export function pickText(value: ContentText, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale];
}
