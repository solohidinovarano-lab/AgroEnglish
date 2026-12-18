# AgroLingo Verification & Testing Guide

## Automated Checks

1. **TypeScript Strict Check**:
   ```bash
   npm run typecheck
   ```
2. **Trilingual Localization Check (`uz` Latin, `en`, `ru`)**:
   ```bash
   npm run i18n:check
   ```
   Verifies 100% key parity, `{variable}` placeholder parity, and zero Cyrillic characters inside Uzbek Latin strings.
3. **Vitest Unit & Generator Suite**:
   ```bash
   npm test
   ```
   Covers:
   - `morphology.test.ts` — `a`/`an` acoustics, irregular plurals, verb conjugation.
   - `questionGenerator.test.ts` — validates 460+ bank items and 1,000+ generated items for uniqueness and grammar hygiene.
   - `scoring.test.ts` — answer matching, non-punitive hints, Uzbek 5-point + letter grade calculations.
   - `analytics.test.ts` — 5-attempt weakness threshold, 14-day exponential decay, adaptive flow zone, SM-2 SRS.
   - `storage.test.ts` — Zod validation, corrupted JSON safety fallback, schema migrations.
   - `i18n.test.ts` — translation keys, placeholders, Russian/Uzbek/English plural rules.
   - `dailyAndStreak.test.ts` — deterministic Daily Challenge and clock-tamper streak guard.
4. **Production Bundle Build**:
   ```bash
   npm run build
   ```
