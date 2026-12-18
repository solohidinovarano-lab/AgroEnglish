import type { Question } from '@/src/types';
import { startsWithVowelSound } from './morphology';

export interface ValidationResult {
  valid: boolean;
  reasons: string[];
}

/**
 * Validates generated questions to guarantee zero grammatical artifacts,
 * empty options, duplicate options, or broken formatting.
 */
export function validateGeneratedQuestion(q: Question): ValidationResult {
  const reasons: string[] = [];

  const prompt = q.prompt.trim();
  if (!prompt || prompt.length < 8) {
    reasons.push('Prompt too short or empty');
  }
  if (/\s{2,}/.test(prompt)) {
    reasons.push('Prompt contains double spaces');
  }
  if (/\b(?:undefined|null|NaN|\[object Object\])\b/i.test(prompt)) {
    reasons.push('Prompt contains invalid interpolated token');
  }
  if (!/^[A-Z0-9"“]/.test(prompt)) {
    reasons.push('Prompt must start with capital letter or quote');
  }
  if (!/[.?!:"]$/.test(prompt)) {
    reasons.push('Prompt must end with punctuation');
  }

  // Catch obvious "a <vowel-word>" or "an <consonant-word>" mismatches inside generated stems
  const articleRegex = /\b(a|an)\s+([a-zA-Z-]{3,})/gi;
  let match: RegExpExecArray | null;
  while ((match = articleRegex.exec(prompt)) !== null) {
    const art = (match[1] ?? '').toLowerCase();
    const word = match[2] ?? '';
    if (word === '___' || word === 'or' || word === 'and') continue;
    const vowel = startsWithVowelSound(word);
    if (art === 'a' && vowel && !word.startsWith('uni') && !word.startsWith('use')) {
      reasons.push(`Article mismatch: "a ${word}"`);
    }
    if (art === 'an' && !vowel) {
      reasons.push(`Article mismatch: "an ${word}"`);
    }
  }

  if (q.type === 'multiple-choice' || q.type === 'listen-choose' || q.type === 'true-false') {
    if (!q.options || q.options.length < 2) {
      reasons.push('Choice question requires at least 2 options');
    } else {
      const seenTexts = new Set<string>();
      const seenIds = new Set<string>();
      for (const opt of q.options) {
        const cleanText = opt.text.trim().toLowerCase();
        if (!cleanText) reasons.push(`Empty option text for id ${opt.id}`);
        if (seenTexts.has(cleanText)) reasons.push(`Duplicate option text: "${opt.text}"`);
        if (seenIds.has(opt.id)) reasons.push(`Duplicate option id: "${opt.id}"`);
        seenTexts.add(cleanText);
        seenIds.add(opt.id);
      }
      if (q.correct.length !== 1 || !q.options.some((o) => o.id === q.correct[0])) {
        reasons.push('Single-choice question must have exactly one valid correct option id');
      }
    }
  } else if (q.correct.length === 0 || q.correct.some((c) => !c.trim())) {
    reasons.push('Correct answer array cannot be empty');
  }

  if (!q.explanation.uz.trim() || !q.explanation.en.trim() || !q.explanation.ru.trim()) {
    reasons.push('Trilingual explanation must be populated');
  }

  if (!q.hints || q.hints.length === 0) {
    reasons.push('At least 1 localized hint required');
  }

  return { valid: reasons.length === 0, reasons };
}
