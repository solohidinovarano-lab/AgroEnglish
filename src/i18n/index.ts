import { useAppStore } from '@/src/store/useAppStore';
import type { Locale } from '@/src/types';
import { en } from './locales/en';
import { ru } from './locales/ru';
import { uz } from './locales/uz';

const DICTS = { en, uz, ru } as const;

type NestedDict = { [key: string]: string | NestedDict };

function getByPath(obj: NestedDict, path: string): string | undefined {
  const parts = path.split('.');
  let current: string | NestedDict | undefined = obj;
  for (const part of parts) {
    if (!current || typeof current === 'string') return undefined;
    current = current[part];
  }
  return typeof current === 'string' ? current : undefined;
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en';
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith('uz')) return 'uz';
  if (lang.startsWith('ru')) return 'ru';
  return 'en';
}

export function interpolate(
  template: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const val = vars[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}

export function getPluralCategory(locale: Locale, count: number): 'one' | 'few' | 'many' | 'other' {
  const abs = Math.abs(count);
  if (locale === 'ru') {
    const mod10 = abs % 10;
    const mod100 = abs % 100;
    if (mod10 === 1 && mod100 !== 11) return 'one';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'few';
    if (mod10 === 0 || (mod10 >= 5 && mod10 <= 9) || (mod100 >= 11 && mod100 <= 14)) return 'many';
    return 'other';
  }
  return abs === 1 ? 'one' : 'other';
}

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const dict = DICTS[locale] as unknown as NestedDict;
  const fallback = DICTS.en as unknown as NestedDict;
  const raw = getByPath(dict, key) ?? getByPath(fallback, key) ?? key;
  return interpolate(raw, vars);
}

export function translatePlural(
  locale: Locale,
  forms: Record<'one' | 'few' | 'many' | 'other', string> | Record<'one' | 'other', string>,
  count: number
): string {
  const cat = getPluralCategory(locale, count);
  const record = forms as Record<string, string>;
  const template = record[cat] ?? record.other ?? '';
  return interpolate(template, { count });
}

export function useT() {
  const locale = useAppStore((s) => s.locale);
  const t = (key: string, vars?: Record<string, string | number>) =>
    translate(locale, key, vars);
  return { t, locale };
}
