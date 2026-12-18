import type { Locale } from '@/src/types';
import { getIntlLocale } from './date';

export function formatNumber(num: number, locale: Locale): string {
  try {
    return new Intl.NumberFormat(getIntlLocale(locale)).format(num);
  } catch {
    return String(num);
  }
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
