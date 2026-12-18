/**
 * Explicit English morphology rules & agricultural lexicon for error-free template generation.
 */

export interface NounEntry {
  singular: string;
  plural?: string;
  countable: boolean;
  vowelSound?: boolean;
  topic: string;
}

export interface VerbEntry {
  base: string;
  thirdPerson?: string;
  past?: string;
  pastParticiple?: string;
  ing?: string;
}

const IRREGULAR_PLURALS: Record<string, string> = {
  knife: 'knives',
  tooth: 'teeth',
  chassis: 'chassis',
  foot: 'feet',
  man: 'men',
  woman: 'women',
  sheep: 'sheep',
  wheat: 'wheat',
  corn: 'corn',
  barley: 'barley',
  rice: 'rice',
  cotton: 'cotton',
  straw: 'straw',
  chaff: 'chaff',
  soil: 'soil',
  coolant: 'coolant',
  fuel: 'fuel',
  diesel: 'diesel',
  equipment: 'equipment',
  machinery: 'machinery',
};

const SILENT_H_WORDS = new Set(['hour', 'hours', 'honest', 'honor', 'heir', 'herb']);
const CONSONANT_U_PREFIXES = [
  'unit',
  'unique',
  'univers',
  'uniform',
  'union',
  'unilateral',
  'use',
  'util',
  'eu',
  'one',
  'u-joint',
  'utensil',
];

export function startsWithVowelSound(phrase: string): boolean {
  const clean = phrase.trim().toLowerCase();
  if (!clean) return false;
  const firstWord = clean.split(/\s+/)[0] ?? clean;

  if (SILENT_H_WORDS.has(firstWord)) return true;
  if (firstWord.startsWith('hydraulic')) return false;
  for (const prefix of CONSONANT_U_PREFIXES) {
    if (firstWord.startsWith(prefix)) return false;
  }
  // Acronyms like PTO (/pi:/), GPS (/dʒi:/), RTK (/ɑːr/), LED (/el/), ISO (/aɪ/)
  if (/^[a-z0-9-]+$/i.test(firstWord) && firstWord === firstWord.toUpperCase() && firstWord.length <= 5) {
    const firstChar = firstWord[0] ?? '';
    return ['A', 'E', 'F', 'H', 'I', 'L', 'M', 'N', 'O', 'R', 'S', 'X'].includes(firstChar);
  }
  // Normal acronyms written lowercase
  if (['rtk', 'isobus', 'ndvi', 'rpm', 'led', 'hvac', 'oem', 'abs'].includes(firstWord)) {
    return ['rtk', 'isobus', 'ndvi', 'rpm', 'led', 'hvac', 'oem', 'abs'].includes(firstWord);
  }
  if (['pto', 'gps', 'usb'].includes(firstWord)) return false;

  return /^[aeiou]/.test(firstWord);
}

export function aOrAn(phrase: string, capitalized = false): string {
  const article = startsWithVowelSound(phrase) ? 'an' : 'a';
  return capitalized ? article[0]!.toUpperCase() + article.slice(1) : article;
}

export function withArticle(phrase: string, capitalized = false): string {
  return `${aOrAn(phrase, capitalized)} ${phrase}`;
}

export function pluralize(noun: string): string {
  const lower = noun.toLowerCase().trim();
  if (IRREGULAR_PLURALS[lower]) return IRREGULAR_PLURALS[lower]!;
  if (/(s|sh|ch|x|z)$/i.test(lower)) return `${noun}es`;
  if (/[^aeiou]y$/i.test(lower)) return `${noun.slice(0, -1)}ies`;
  if (/f$/i.test(lower)) return `${noun.slice(0, -1)}ves`;
  if (/fe$/i.test(lower)) return `${noun.slice(0, -2)}ves`;
  return `${noun}s`;
}

const IRREGULAR_THIRD: Record<string, string> = {
  be: 'is',
  have: 'has',
  do: 'does',
  go: 'goes',
};

export function thirdPerson(base: string): string {
  const lower = base.toLowerCase().trim();
  if (IRREGULAR_THIRD[lower]) return IRREGULAR_THIRD[lower]!;
  if (/(s|sh|ch|x|z|o)$/i.test(lower)) return `${base}es`;
  if (/[^aeiou]y$/i.test(lower)) return `${base.slice(0, -1)}ies`;
  return `${base}s`;
}

const IRREGULAR_PAST: Record<string, { past: string; pp: string }> = {
  be: { past: 'was', pp: 'been' },
  break: { past: 'broke', pp: 'broken' },
  bring: { past: 'brought', pp: 'brought' },
  build: { past: 'built', pp: 'built' },
  buy: { past: 'bought', pp: 'bought' },
  cut: { past: 'cut', pp: 'cut' },
  drive: { past: 'drove', pp: 'driven' },
  fall: { past: 'fell', pp: 'fallen' },
  find: { past: 'found', pp: 'found' },
  fly: { past: 'flew', pp: 'flown' },
  get: { past: 'got', pp: 'got' },
  give: { past: 'gave', pp: 'given' },
  go: { past: 'went', pp: 'gone' },
  grow: { past: 'grew', pp: 'grown' },
  have: { past: 'had', pp: 'had' },
  hold: { past: 'held', pp: 'held' },
  keep: { past: 'kept', pp: 'kept' },
  know: { past: 'knew', pp: 'known' },
  leave: { past: 'left', pp: 'left' },
  lose: { past: 'lost', pp: 'lost' },
  make: { past: 'made', pp: 'made' },
  put: { past: 'put', pp: 'put' },
  read: { past: 'read', pp: 'read' },
  run: { past: 'ran', pp: 'run' },
  see: { past: 'saw', pp: 'seen' },
  send: { past: 'sent', pp: 'sent' },
  set: { past: 'set', pp: 'set' },
  shut: { past: 'shut', pp: 'shut' },
  spin: { past: 'spun', pp: 'spun' },
  spread: { past: 'spread', pp: 'spread' },
  take: { past: 'took', pp: 'taken' },
  tell: { past: 'told', pp: 'told' },
  wear: { past: 'wore', pp: 'worn' },
  write: { past: 'wrote', pp: 'written' },
};

const DOUBLE_CONSONANT_ED = new Set(['stop', 'slip', 'clog', 'drop', 'fit', 'plan', 'pin', 'scan', 'top']);
const DOUBLE_CONSONANT_ING = new Set([
  ...DOUBLE_CONSONANT_ED,
  'run',
  'set',
  'cut',
  'spin',
  'shut',
  'put',
  'hit',
  'sit',
  'get',
]);

export function pastTense(base: string): string {
  const lower = base.toLowerCase().trim();
  if (IRREGULAR_PAST[lower]) return IRREGULAR_PAST[lower]!.past;
  if (lower.endsWith('e')) return `${base}d`;
  if (/[^aeiou]y$/i.test(lower)) return `${base.slice(0, -1)}ied`;
  if (DOUBLE_CONSONANT_ED.has(lower)) return `${base}${base.slice(-1)}ed`;
  return `${base}ed`;
}

export function pastParticiple(base: string): string {
  const lower = base.toLowerCase().trim();
  if (IRREGULAR_PAST[lower]) return IRREGULAR_PAST[lower]!.pp;
  return pastTense(base);
}

export function ingForm(base: string): string {
  const lower = base.toLowerCase().trim();
  if (lower === 'be') return 'being';
  if (lower.endsWith('ie')) return `${base.slice(0, -2)}ying`;
  if (lower.endsWith('e') && !lower.endsWith('ee')) return `${base.slice(0, -1)}ing`;
  if (DOUBLE_CONSONANT_ING.has(lower)) return `${base}${base.slice(-1)}ing`;
  return `${base}ing`;
}

export const LEXICON_NOUNS: NounEntry[] = [
  { singular: 'tractor', countable: true, topic: 'machines' },
  { singular: 'combine harvester', countable: true, topic: 'machines' },
  { singular: 'mouldboard plough', countable: true, topic: 'machines' },
  { singular: 'disc harrow', countable: true, topic: 'machines' },
  { singular: 'precision seeder', countable: true, topic: 'machines' },
  { singular: 'boom sprayer', countable: true, topic: 'machines' },
  { singular: 'hydraulic pump', countable: true, vowelSound: false, topic: 'hydraulics' },
  { singular: 'hydraulic cylinder', countable: true, vowelSound: false, topic: 'hydraulics' },
  { singular: 'hydraulic hose', countable: true, vowelSound: false, topic: 'hydraulics' },
  { singular: 'oil filter', countable: true, vowelSound: true, topic: 'engine' },
  { singular: 'air filter', countable: true, vowelSound: true, topic: 'engine' },
  { singular: 'alternator belt', countable: true, vowelSound: true, topic: 'engine' },
  { singular: 'fuel injector', countable: true, topic: 'engine' },
  { singular: 'exhaust pipe', countable: true, vowelSound: true, topic: 'engine' },
  { singular: 'torque wrench', countable: true, topic: 'tools' },
  { singular: 'vernier caliper', countable: true, topic: 'tools' },
  { singular: 'feeler gauge', countable: true, topic: 'tools' },
  { singular: 'pressure gauge', countable: true, topic: 'tools' },
  { singular: 'angle grinder', countable: true, vowelSound: true, topic: 'tools' },
  { singular: 'agricultural drone', countable: true, vowelSound: true, topic: 'precision-ag' },
  { singular: 'irrigation valve', countable: true, vowelSound: true, topic: 'field-operations' },
  { singular: 'grain silo', countable: true, topic: 'crops' },
  { singular: 'hour meter', countable: true, vowelSound: true, topic: 'maintenance' },
  { singular: 'operator cab', countable: true, vowelSound: true, topic: 'safety' },
  { singular: 'unloading auger', countable: true, vowelSound: true, topic: 'machines' },
];
