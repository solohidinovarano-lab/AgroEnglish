import { describe, expect, it } from 'vitest';
import { translate, translatePlural } from '@/src/i18n';
import { en } from '@/src/i18n/locales/en';
import { ru } from '@/src/i18n/locales/ru';
import { uz } from '@/src/i18n/locales/uz';

function flatten(obj: Record<string, unknown>, prefix = ''): Record<string, string> {
  const res: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') res[key] = v;
    else if (v && typeof v === 'object') Object.assign(res, flatten(v as Record<string, unknown>, key));
  }
  return res;
}

describe('Trilingual i18n Integrity (uz Latin, en, ru)', () => {
  it('maintains 100% key and placeholder parity and zero Cyrillic in Uzbek Latin', () => {
    const enMap = flatten(en as unknown as Record<string, unknown>);
    const uzMap = flatten(uz as unknown as Record<string, unknown>);
    const ruMap = flatten(ru as unknown as Record<string, unknown>);

    const enKeys = Object.keys(enMap).sort();
    expect(Object.keys(uzMap).sort()).toEqual(enKeys);
    expect(Object.keys(ruMap).sort()).toEqual(enKeys);

    for (const k of enKeys) {
      expect(uzMap[k], `Cyrillic leaked into uz.${k}`).not.toMatch(/[\u0400-\u04FF]/);
      const enVars = (enMap[k]?.match(/\{\w+\}/g) ?? []).sort();
      const uzVars = (uzMap[k]?.match(/\{\w+\}/g) ?? []).sort();
      const ruVars = (ruMap[k]?.match(/\{\w+\}/g) ?? []).sort();
      expect(uzVars, `Placeholder mismatch in uz.${k}`).toEqual(enVars);
      expect(ruVars, `Placeholder mismatch in ru.${k}`).toEqual(enVars);
    }
  });

  it('supports variable interpolation and Russian/English plural rules', () => {
    expect(translate('en', 'quiz.questionProgress', { current: 2, total: 10 })).toBe(
      'Question 2 of 10'
    );
    const ruForms = {
      one: '{count} урок',
      few: '{count} урока',
      many: '{count} уроков',
      other: '{count} уроков',
    };
    expect(translatePlural('ru', ruForms, 1)).toBe('1 урок');
    expect(translatePlural('ru', ruForms, 3)).toBe('3 урока');
    expect(translatePlural('ru', ruForms, 5)).toBe('5 уроков');
  });
});
