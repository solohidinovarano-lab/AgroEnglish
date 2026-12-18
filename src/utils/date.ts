import type { Locale } from '@/src/types';

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1);
  date.setDate(date.getDate() + days);
  return getLocalDateKey(date);
}

export function diffDaysBetweenKeys(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const from = Date.UTC(fy ?? 2026, (fm ?? 1) - 1, fd ?? 1);
  const to = Date.UTC(ty ?? 2026, (tm ?? 1) - 1, td ?? 1);
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

export function isClockManipulated(lastActiveDate: string, currentDateKey: string): boolean {
  if (!lastActiveDate) return false;
  return diffDaysBetweenKeys(lastActiveDate, currentDateKey) < 0;
}

export function getIntlLocale(locale: Locale): string {
  if (locale === 'uz') return 'uz-Latn-UZ';
  if (locale === 'ru') return 'ru-RU';
  return 'en-US';
}

export function formatDateLocalized(isoOrKey: string, locale: Locale): string {
  const date = isoOrKey.length === 10 ? new Date(`${isoOrKey}T12:00:00`) : new Date(isoOrKey);
  if (Number.isNaN(date.getTime())) return isoOrKey;
  try {
    return new Intl.DateTimeFormat(getIntlLocale(locale), {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatShortDate(isoOrKey: string, locale: Locale = 'en'): string {
  return formatDateLocalized(isoOrKey, locale);
}

export function isPastDue(dueDateIso: string, now: Date = new Date()): boolean {
  const due = new Date(dueDateIso);
  return !Number.isNaN(due.getTime()) && now.getTime() > due.getTime();
}
