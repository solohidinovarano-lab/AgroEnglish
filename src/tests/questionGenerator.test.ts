import { describe, expect, it } from 'vitest';
import { QUESTION_BANK } from '@/src/data/questionBank';
import { generatePracticeSet } from '@/src/services/generator/questionGenerator';
import { validateGeneratedQuestion } from '@/src/services/generator/validators';

describe('Question Bank & Random Practice Generator', () => {
  it('validates all static question bank items', () => {
    expect(QUESTION_BANK.length).toBeGreaterThanOrEqual(400);
    for (const q of QUESTION_BANK) {
      const res = validateGeneratedQuestion(q);
      expect(res.valid, `Question ${q.id} invalid: ${res.reasons.join(', ')}`).toBe(true);
    }
  });

  it('generates 1000+ clean, non-duplicate, grammar-valid questions across random seeds', () => {
    let totalChecked = 0;
    for (let seed = 1; seed <= 100; seed++) {
      const batch = generatePracticeSet({
        count: 10,
        seed,
      });
      expect(batch.length).toBeGreaterThan(0);

      const prompts = new Set<string>();
      for (const q of batch) {
        totalChecked += 1;
        expect(q.prompt.trim().length).toBeGreaterThan(5);
        expect(q.prompt).not.toMatch(/\s{2,}/);
        expect(q.correct.length).toBeGreaterThan(0);
        expect(prompts.has(q.prompt)).toBe(false);
        prompts.add(q.prompt);

        if (q.options) {
          const uniqueOpts = new Set(q.options.map((o) => o.text.trim().toLowerCase()));
          expect(uniqueOpts.size).toBe(q.options.length);
        }

        const validation = validateGeneratedQuestion(q);
        expect(validation.valid, `Generated ${q.id}: ${validation.reasons.join(', ')}`).toBe(true);
      }
    }
    expect(totalChecked).toBeGreaterThanOrEqual(1000);
  });
});
