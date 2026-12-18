import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import type { Question, VocabularyItem } from '@/src/types';

function pickDistractors(
  source: VocabularyItem,
  pool: VocabularyItem[],
  offset: number
): VocabularyItem[] {
  const sameTopic = pool.filter((v) => v.id !== source.id && v.topic === source.topic);
  const fallback = pool.filter((v) => v.id !== source.id && v.topic !== source.topic);
  const combined = [...sameTopic, ...fallback];
  const out: VocabularyItem[] = [];
  for (let i = 0; i < combined.length && out.length < 3; i++) {
    const candidate = combined[(i * 7 + offset) % combined.length];
    if (candidate && !out.some((x) => x.id === candidate.id || x.term === candidate.term)) {
      out.push(candidate);
    }
  }
  return out;
}

function maskTermInExample(example: string, term: string): string | null {
  const cleanTerm = term.split('/')[0]?.trim() ?? term;
  if (cleanTerm.length < 3) return null;
  const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`\\b${escaped}\\b`, 'i');
  if (!re.test(example)) return null;
  return example.replace(re, '___');
}

export function buildVocabDrillBank(): Question[] {
  const items: Question[] = [];
  const nounOrVerbPool = VOCABULARY.filter(
    (v) => v.partOfSpeech === 'noun' || v.partOfSpeech === 'verb' || v.partOfSpeech === 'adjective'
  );

  // 1) Definition -> Term multiple choice (first 220 clean items)
  nounOrVerbPool.slice(0, 220).forEach((item, idx) => {
    const dist = pickDistractors(item, nounOrVerbPool, idx + 3);
    if (dist.length < 3) return;
    const rawOpts = [item, ...dist];
    const rot = idx % 4;
    const rotated = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
    const optionIds = ['a', 'b', 'c', 'd'] as const;
    const correctIndex = rotated.findIndex((o) => o.id === item.id);
    const correctId = optionIds[correctIndex] ?? 'a';

    items.push({
      id: `q_vb_def_${idx + 1}`,
      type: 'multiple-choice',
      skill: 'vocabulary',
      level: item.level,
      topic: item.topic,
      tags: [item.topic, item.level, 'vocab-definition'],
      prompt: `Choose the technical English term matching this definition: "${item.definitionEn}"`,
      options: rotated.map((opt, oIdx) => ({
        id: optionIds[oIdx] ?? 'a',
        text: opt.term,
      })),
      correct: [correctId],
      explanation: {
        uz: `«${item.term}» (${item.translation.uz}) — ${item.definitionEn}`,
        en: `"${item.term}" means: ${item.definitionEn}`,
        ru: `«${item.term}» (${item.translation.ru}) — ${item.definitionEn}`,
      },
      hints: [
        {
          uz: `Oʻzbekcha maʼnosi: ${item.translation.uz}`,
          en: `Topic: ${item.topic} · Part of speech: ${item.partOfSpeech}`,
          ru: `Русский перевод: ${item.translation.ru}`,
        },
        {
          uz: `Birinchi harfi: "${item.term.charAt(0).toUpperCase()}..."`,
          en: `Starts with "${item.term.charAt(0).toUpperCase()}..."`,
          ru: `Начинается с буквы "${item.term.charAt(0).toUpperCase()}..."`,
        },
        {
          uz: `Birikma namunasi: ${item.collocations[0] ?? item.term}`,
          en: `Common collocation: ${item.collocations[0] ?? item.term}`,
          ru: `Частое сочетание: ${item.collocations[0] ?? item.term}`,
        },
      ],
      difficulty: item.level === 'A2' ? 2 : 3,
      points: item.level === 'A2' ? 10 : 12,
      source: 'bank',
      errorCategory: 'vocab-meaning',
    });
  });

  // 2) Contextual fill-in-the-blank from authentic example sentences (next 85 valid masked sentences)
  let fillCount = 0;
  for (let i = 0; i < VOCABULARY.length && fillCount < 85; i++) {
    const item = VOCABULARY[i];
    if (!item) continue;
    const masked = maskTermInExample(item.exampleEn, item.term);
    if (!masked) continue;
    const cleanAnswer = (item.term.split('/')[0]?.trim() ?? item.term).toLowerCase();
    if (cleanAnswer.includes(' ')) continue; // keep single-word fill blanks crisp and unambiguous

    fillCount++;
    items.push({
      id: `q_vb_ctx_${fillCount}`,
      type: 'fill-blank',
      skill: 'vocabulary',
      level: item.level,
      topic: item.topic,
      tags: [item.topic, item.level, 'context-fill'],
      prompt: `Complete the engineering sentence with the right term: "${masked}"`,
      correct: [cleanAnswer],
      explanation: {
        uz: `Toʻliq gap: "${item.exampleEn}" («${item.translation.uz}»).`,
        en: `Full sentence: "${item.exampleEn}"`,
        ru: `Полное предложение: "${item.exampleEn}" («${item.translation.ru}»).`,
      },
      hints: [
        {
          uz: `Tarjimasi: ${item.translation.uz}`,
          en: `Meaning: ${item.definitionEn}`,
          ru: `Перевод: ${item.translation.ru}`,
        },
        {
          uz: `"${cleanAnswer.charAt(0).toUpperCase()}" harfi bilan boshlanadi (${cleanAnswer.length} harf).`,
          en: `Starts with "${cleanAnswer.charAt(0).toUpperCase()}" (${cleanAnswer.length} letters).`,
          ru: `Начинается на "${cleanAnswer.charAt(0).toUpperCase()}" (${cleanAnswer.length} букв).`,
        },
        {
          uz: `Misol tarjimasi: ${item.exampleTranslation.uz}`,
          en: `Part of speech: ${item.partOfSpeech}`,
          ru: `Перевод примера: ${item.exampleTranslation.ru}`,
        },
      ],
      difficulty: 3,
      points: 12,
      source: 'bank',
      errorCategory: 'spelling',
    });
  }

  // 3) Listen & choose / pronunciation drills (30 items)
  nounOrVerbPool.slice(0, 30).forEach((item, idx) => {
    const dist = pickDistractors(item, nounOrVerbPool, idx + 19);
    if (dist.length < 3) return;
    const rawOpts = [item, ...dist];
    const rot = (idx + 1) % 4;
    const rotated = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
    const optionIds = ['a', 'b', 'c', 'd'] as const;
    const correctId = optionIds[rotated.findIndex((o) => o.id === item.id)] ?? 'a';

    items.push({
      id: `q_vb_aud_${idx + 1}`,
      type: 'listen-choose',
      skill: 'listening',
      level: item.level,
      topic: item.topic,
      tags: [item.topic, item.level, 'audio-term'],
      prompt: 'Listen to the technical term and select its correct meaning in context:',
      audioText: item.term,
      options: rotated.map((opt, oIdx) => ({
        id: optionIds[oIdx] ?? 'a',
        text: `${opt.term} — ${opt.definitionEn.slice(0, 62)}${opt.definitionEn.length > 62 ? '...' : ''}`,
      })),
      correct: [correctId],
      explanation: {
        uz: `Talaffuz qilingan atama: «${item.term}» (${item.ipa}) — ${item.translation.uz}.`,
        en: `You heard "${item.term}" (${item.ipa}): ${item.definitionEn}`,
        ru: `Прозвучал термин «${item.term}» (${item.ipa}) — ${item.translation.ru}.`,
      },
      hints: [
        {
          uz: `Fonetik transkripsiya: ${item.ipa}`,
          en: `IPA pronunciation: ${item.ipa}`,
          ru: `Транскрипция: ${item.ipa}`,
        },
        {
          uz: `Mavzu: ${item.topic}`,
          en: `Topic category: ${item.topic}`,
          ru: `Раздел: ${item.topic}`,
        },
        {
          uz: 'Sekin tezlikda qayta tinglab koʻring.',
          en: 'Replay slowly at 0.8x speed.',
          ru: 'Прослушайте ещё раз на скорости 0.8x.',
        },
      ],
      difficulty: 2,
      points: 10,
      source: 'bank',
      errorCategory: 'listening-detail',
    });
  });

  return items;
}

export const VOCAB_DRILL_QUESTIONS: Question[] = buildVocabDrillBank();
