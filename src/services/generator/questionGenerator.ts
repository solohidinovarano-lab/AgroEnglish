import { QUESTION_BANK } from '@/src/data/questionBank';
import type { CEFRLevel, ErrorCategory, ProgressState, Question, QuestionType, Skill } from '@/src/types';
import { getWeakestCategories } from '@/src/services/analytics/weaknessAnalyzer';
import { createSeededRng } from './seededRandom';
import { QUESTION_TEMPLATES } from './templates/templates';
import { validateGeneratedQuestion } from './validators';

export interface GeneratorOptions {
  skill?: Skill | 'all';
  topic?: string | 'all';
  level?: CEFRLevel | 'all';
  type?: QuestionType | 'all';
  count: number;
  difficulty?: 1 | 2 | 3 | 4 | 5 | 'all';
  weakSpotsOnly?: boolean;
  progress?: ProgressState | null;
  recentQuestionIds?: string[];
  seed?: number | string;
}

function hashPromptFingerprint(q: Question): string {
  return `${q.type}::${q.prompt.trim().toLowerCase()}`;
}

export function generatePracticeSet(options: GeneratorOptions): Question[] {
  const rng = createSeededRng(options.seed ?? `${Date.now()}-${Math.random()}`);
  const recentSet = new Set(options.recentQuestionIds ?? options.progress?.recentQuestionIds ?? []);
  const targetCount = Math.max(1, Math.min(40, options.count));

  const weakCategories: ErrorCategory[] =
    options.weakSpotsOnly && options.progress
      ? getWeakestCategories(options.progress.weaknessProfile, 4).map((w) => w.category)
      : [];

  const matchesFilter = (q: Question, ignoreRecent = false): boolean => {
    if (!ignoreRecent && recentSet.has(q.id)) return false;
    if (options.skill && options.skill !== 'all' && q.skill !== options.skill) return false;
    if (options.topic && options.topic !== 'all' && q.topic !== options.topic) return false;
    if (options.level && options.level !== 'all' && q.level !== options.level) return false;
    if (options.type && options.type !== 'all' && q.type !== options.type) return false;
    if (options.difficulty && options.difficulty !== 'all' && q.difficulty !== options.difficulty) {
      return false;
    }
    if (weakCategories.length > 0 && q.errorCategory && !weakCategories.includes(q.errorCategory)) {
      return false;
    }
    return true;
  };

  const results: Question[] = [];
  const usedFingerprints = new Set<string>();
  const usedIds = new Set<string>();

  const tryPush = (q: Question): boolean => {
    const fp = hashPromptFingerprint(q);
    if (usedIds.has(q.id) || usedFingerprints.has(fp)) return false;
    const validation = validateGeneratedQuestion(q);
    if (!validation.valid) return false;
    usedIds.add(q.id);
    usedFingerprints.add(fp);
    results.push(q);
    return true;
  };

  // 1) Try template generation first for fresh non-memorized items (aim for ~50% generated when possible)
  const matchingTemplates = rng.shuffle(
    QUESTION_TEMPLATES.filter((t) => {
      if (options.skill && options.skill !== 'all' && t.skill !== options.skill) return false;
      if (options.topic && options.topic !== 'all' && t.topic !== options.topic) return false;
      if (options.level && options.level !== 'all' && t.level !== options.level) return false;
      if (options.type && options.type !== 'all' && t.type !== options.type) return false;
      if (options.difficulty && options.difficulty !== 'all' && t.difficulty !== options.difficulty) {
        return false;
      }
      if (weakCategories.length > 0 && !weakCategories.includes(t.errorCategory)) return false;
      return true;
    })
  );

  const templateQuota = Math.ceil(targetCount * 0.5);
  let serial = 1;
  for (let attempt = 0; attempt < matchingTemplates.length * 4 && results.length < templateQuota; attempt++) {
    const tpl = matchingTemplates[attempt % matchingTemplates.length];
    if (!tpl) break;
    const candidate = tpl.build(rng, serial++);
    // Recheck generated dynamic topic/level in case template uses lexicon picks
    if (options.topic && options.topic !== 'all' && candidate.topic !== options.topic) continue;
    tryPush(candidate);
  }

  // 2) Supplement from curated QUESTION_BANK avoiding recentQuestionIds
  const matchingBank = rng.shuffle(QUESTION_BANK.filter((q) => matchesFilter(q, false)));
  for (const q of matchingBank) {
    if (results.length >= targetCount) break;
    tryPush(q);
  }

  // 3) Fallback ignoring recentQuestionIds or relaxing topic/weakness filter if pool is smaller than requested count
  if (results.length < targetCount) {
    const relaxed = rng.shuffle(QUESTION_BANK.filter((q) => matchesFilter(q, true)));
    for (const q of relaxed) {
      if (results.length >= targetCount) break;
      tryPush(q);
    }
  }

  if (results.length < targetCount) {
    const broadSkill = rng.shuffle(
      QUESTION_BANK.filter((q) => (!options.skill || options.skill === 'all' || q.skill === options.skill))
    );
    for (const q of broadSkill) {
      if (results.length >= targetCount) break;
      tryPush(q);
    }
  }

  if (results.length < targetCount) {
    for (const q of rng.shuffle(QUESTION_BANK)) {
      if (results.length >= targetCount) break;
      tryPush(q);
    }
  }

  return results.slice(0, targetCount);
}
