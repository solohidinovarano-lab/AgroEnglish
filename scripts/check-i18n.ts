import { en } from '../src/i18n/locales/en';
import { ru } from '../src/i18n/locales/ru';
import { uz } from '../src/i18n/locales/uz';

type Nested = Record<string, unknown>;

function flattenKeys(obj: Nested, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') {
      out[nextKey] = v;
    } else if (v && typeof v === 'object') {
      Object.assign(out, flattenKeys(v as Nested, nextKey));
    }
  }
  return out;
}

function extractPlaceholders(str: string): string[] {
  const matches = str.match(/\{(\w+)\}/g) ?? [];
  return Array.from(new Set(matches)).sort();
}

const enFlat = flattenKeys(en as unknown as Nested);
const uzFlat = flattenKeys(uz as unknown as Nested);
const ruFlat = flattenKeys(ru as unknown as Nested);

const errors: string[] = [];

const allKeys = Array.from(new Set([...Object.keys(enFlat), ...Object.keys(uzFlat), ...Object.keys(ruFlat)])).sort();

for (const key of allKeys) {
  if (!(key in enFlat)) errors.push(`Missing in en: ${key}`);
  if (!(key in uzFlat)) errors.push(`Missing in uz: ${key}`);
  if (!(key in ruFlat)) errors.push(`Missing in ru: ${key}`);

  const enVal = enFlat[key] ?? '';
  const uzVal = uzFlat[key] ?? '';
  const ruVal = ruFlat[key] ?? '';

  const pEn = extractPlaceholders(enVal).join(',');
  const pUz = extractPlaceholders(uzVal).join(',');
  const pRu = extractPlaceholders(ruVal).join(',');

  if (pEn !== pUz || pEn !== pRu) {
    errors.push(`Placeholder mismatch at "${key}": en=[${pEn}] uz=[${pUz}] ru=[${pRu}]`);
  }

  if (/[\u0400-\u04FF]/.test(uzVal)) {
    errors.push(`Cyrillic script detected in Uzbek Latin value for "${key}": ${uzVal}`);
  }
}

if (errors.length > 0) {
  console.error('i18n check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`i18n check passed: ${allKeys.length} keys verified across uz, en, ru with zero Cyrillic in uz.`);
