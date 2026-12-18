import type { Locale, LocalizedText } from '@/src/types';

export function getLocalized(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return '';
  return text[locale] || text.en || text.ru || text.uz || '';
}
