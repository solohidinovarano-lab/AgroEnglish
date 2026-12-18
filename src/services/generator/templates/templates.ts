import type { CEFRLevel, ErrorCategory, LocalizedText, Question, QuestionType, Skill } from '@/src/types';
import {
  aOrAn,
  LEXICON_NOUNS,
  pastParticiple,
  pastTense,
  pluralize,
  thirdPerson,
  withArticle,
} from '../morphology';
import type { SeededRng } from '../seededRandom';

export interface QuestionTemplate {
  id: string;
  skill: Skill;
  type: QuestionType;
  level: CEFRLevel;
  topic: string;
  errorCategory: ErrorCategory;
  difficulty: 1 | 2 | 3 | 4 | 5;
  build: (rng: SeededRng, serial: number) => Question;
}

interface MachineActionSlot {
  machine: string;
  actionBase: string;
  objectPhrase: string;
  topic: string;
}

const MACHINE_ACTIONS: MachineActionSlot[] = [
  { machine: 'tractor', actionBase: 'pull', objectPhrase: 'heavy field implements', topic: 'machines' },
  { machine: 'mouldboard plough', actionBase: 'turn', objectPhrase: 'compacted topsoil before sowing', topic: 'machines' },
  { machine: 'disc harrow', actionBase: 'break', objectPhrase: 'hard soil clods smoothly', topic: 'machines' },
  { machine: 'precision seeder', actionBase: 'place', objectPhrase: 'wheat seeds at uniform depth', topic: 'machines' },
  { machine: 'boom sprayer', actionBase: 'apply', objectPhrase: 'crop protection evenly', topic: 'field-operations' },
  { machine: 'combine harvester', actionBase: 'thresh', objectPhrase: 'ripe grain kernels in one pass', topic: 'machines' },
  { machine: 'round baler', actionBase: 'compress', objectPhrase: 'dry straw into dense bales', topic: 'machines' },
  { machine: 'rotary mower', actionBase: 'cut', objectPhrase: 'tall alfalfa cleanly', topic: 'machines' },
  { machine: 'hydraulic pump', actionBase: 'push', objectPhrase: 'pressurized fluid through hoses', topic: 'hydraulics' },
  { machine: 'fuel injector', actionBase: 'spray', objectPhrase: 'atomized diesel into the cylinder', topic: 'engine' },
  { machine: 'air filter', actionBase: 'trap', objectPhrase: 'field dust before combustion', topic: 'engine' },
  { machine: 'alternator', actionBase: 'charge', objectPhrase: 'the 12-volt battery while idling', topic: 'engine' },
  { machine: 'relief valve', actionBase: 'protect', objectPhrase: 'hydraulic hoses from overpressure', topic: 'hydraulics' },
  { machine: 'agricultural drone', actionBase: 'scan', objectPhrase: 'large wheat fields in twenty minutes', topic: 'precision-ag' },
  { machine: 'moisture meter', actionBase: 'measure', objectPhrase: 'wheat water percentage quickly', topic: 'crops' },
  { machine: 'torque wrench', actionBase: 'tighten', objectPhrase: 'wheel bolts to exact Newton-meters', topic: 'tools' },
  { machine: 'feeler gauge', actionBase: 'check', objectPhrase: 'narrow engine valve clearance', topic: 'tools' },
  { machine: 'grease gun', actionBase: 'lubricate', objectPhrase: 'three-point hitch bearings', topic: 'maintenance' },
  { machine: 'cooling radiator', actionBase: 'cool', objectPhrase: 'hot diesel engine coolant', topic: 'engine' },
  { machine: 'unloading auger', actionBase: 'transfer', objectPhrase: 'clean wheat into farm trailers', topic: 'crops' },
];

const ZERO_COND_FACTS: Array<{
  cond: string;
  baseVerb: string;
  wrongPast: string;
  topic: string;
  uz: string;
  en: string;
  ru: string;
}> = [
  { cond: 'If chaff blocks the radiator screen', baseVerb: 'overheats', wrongPast: 'overheated', topic: 'engine', uz: 'Radiator toʻsilsa, dvigatel qizib ketadi.', en: 'Blocked radiators make engines overheat.', ru: 'При забитом радиаторе двигатель перегревается.' },
  { cond: 'If tire pressure stays too low on asphalt', baseVerb: 'wears', wrongPast: 'wore', topic: 'machines', uz: 'Yoʻlda past bosim shinani tez yediradi.', en: 'Low tire pressure wears rubber treads quickly.', ru: 'Низкое давление ускоряет износ шин.' },
  { cond: 'If water enters the fuel injector', baseVerb: 'stalls', wrongPast: 'stalled', topic: 'engine', uz: 'Suv forsunkaga tushsa, dvigatel oʻchadi.', en: 'Water inside diesel injectors stalls the engine.', ru: 'Вода в форсунке глушит двигатель.' },
  { cond: 'If grease stays clean inside bearings', baseVerb: 'drops', wrongPast: 'dropped', topic: 'maintenance', uz: 'Toza moy podshipnikdagi ishqalanishni kamaytiradi.', en: 'Clean grease ensures friction drops.', ru: 'Чистая смазка снижает трение в подшипнике.' },
  { cond: 'If wind speed exceeds 5 meters per second', baseVerb: 'drifts', wrongPast: 'drifted', topic: 'field-operations', uz: 'Shamol 5 m/s dan oshsa, eritma chetga uchadi.', en: 'Strong wind causes spray mist to drift.', ru: 'При сильном ветре раствор сносит с ряда.' },
  { cond: 'If soil moisture climbs above 14 percent', baseVerb: 'spoils', wrongPast: 'spoiled', topic: 'crops', uz: 'Namlik 14% dan yuqori boʻlsa, don buziladi.', en: 'Excess moisture spoils stored wheat.', ru: 'При высокой влажности зерно портится.' },
];

const COMPARATIVE_PAIRS: Array<{
  strong: string;
  weak: string;
  adj: string;
  isLong: boolean;
  topic: string;
}> = [
  { strong: 'A hydraulic lift', weak: 'a manual screw jack', adj: 'strong', isLong: false, topic: 'hydraulics' },
  { strong: 'An RTK auto-steer tractor', weak: 'manual steering in dust', adj: 'accurate', isLong: true, topic: 'precision-ag' },
  { strong: 'A six-furrow reversible plough', weak: 'a two-furrow plough', adj: 'wide', isLong: false, topic: 'machines' },
  { strong: 'Rubber crawler tracks', weak: 'narrow road tires on wet clay', adj: 'gentle', isLong: false, topic: 'machines' },
  { strong: 'A calibrated torque wrench', weak: 'an adjustable spanner', adj: 'reliable', isLong: true, topic: 'tools' },
  { strong: 'Drip irrigation with sensors', weak: 'open-canal flooding', adj: 'efficient', isLong: true, topic: 'field-operations' },
  { strong: 'Powershift transmission', weak: 'an unsynchronized gearbox', adj: 'smooth', isLong: false, topic: 'hydraulics' },
  { strong: 'LED cab work lights', weak: 'old halogen bulbs at night', adj: 'bright', isLong: false, topic: 'safety' },
];

const PASSIVE_PROCESSES: Array<{
  subjectPlural: boolean;
  subject: string;
  baseVerb: string;
  byPhrase: string;
  topic: string;
}> = [
  { subjectPlural: true, subject: 'Wheat seeds', baseVerb: 'place', byPhrase: 'the metering unit', topic: 'field-operations' },
  { subjectPlural: false, subject: 'Hardpan soil', baseVerb: 'break', byPhrase: 'a deep subsoiler', topic: 'field-operations' },
  { subjectPlural: false, subject: 'Dry wheat grain', baseVerb: 'store', byPhrase: 'steel silos', topic: 'crops' },
  { subjectPlural: true, subject: 'Used oil filters', baseVerb: 'replace', byPhrase: 'workshop mechanics', topic: 'maintenance' },
  { subjectPlural: false, subject: 'Engine coolant', baseVerb: 'cool', byPhrase: 'radiator airflow', topic: 'engine' },
  { subjectPlural: true, subject: 'Sprayer nozzles', baseVerb: 'shut', byPhrase: 'section control', topic: 'precision-ag' },
  { subjectPlural: true, subject: 'Combines', baseVerb: 'inspect', byPhrase: 'engineers before June', topic: 'machines' },
  { subjectPlural: false, subject: 'Battery voltage', baseVerb: 'check', byPhrase: 'a digital multimeter', topic: 'tools' },
];

const MODAL_SAFETY_RULES: Array<{
  subject: string;
  modal: 'must' | 'must not';
  baseVerb: string;
  rest: string;
  topic: string;
}> = [
  { subject: 'Operators', modal: 'must', baseVerb: 'buckle', rest: 'their seat belt inside a ROPS cab', topic: 'safety' },
  { subject: 'Mechanics', modal: 'must', baseVerb: 'wear', rest: 'safety goggles when grinding steel', topic: 'safety' },
  { subject: 'Workers', modal: 'must not', baseVerb: 'step', rest: 'over a spinning PTO shaft', topic: 'safety' },
  { subject: 'Trainees', modal: 'must not', baseVerb: 'open', rest: 'a hot pressurized radiator cap', topic: 'safety' },
  { subject: 'Technicians', modal: 'must', baseVerb: 'place', rest: 'support stands under a jacked axle', topic: 'tools' },
  { subject: 'Drivers', modal: 'must not', baseVerb: 'coast', rest: 'downhill in neutral with a heavy trailer', topic: 'safety' },
];

const MEASURE_SPECS: Array<{
  machine: string;
  adj: string;
  valueText: string;
  topic: string;
}> = [
  { machine: 'cutting header', adj: 'wide', valueText: '6.5 meters wide', topic: 'machines' },
  { machine: 'fuel tank', adj: 'large', valueText: '220 liters', topic: 'engine' },
  { machine: 'rear wheel hub bolt', adj: 'tight', valueText: '320 Newton-meters', topic: 'tools' },
  { machine: 'boom sprayer', adj: 'wide', valueText: '24 meters wide', topic: 'field-operations' },
  { machine: 'hydraulic system', adj: 'pressurized', valueText: '190 bar', topic: 'hydraulics' },
  { machine: 'healthy battery', adj: 'charged', valueText: '12.6 volts', topic: 'engine' },
];

const WORD_FORMATION_ITEMS: Array<{
  stem: string;
  promptTemplate: (adjOrNoun: string) => string;
  answer: string;
  topic: string;
  uz: string;
}> = [
  { stem: 'GERMINATE', promptTemplate: (s) => `Uniform planting depth guarantees strong seed ___ (${s}).`, answer: 'germination', topic: 'crops', uz: 'unib chiqish — germination' },
  { stem: 'CALIBRATE', promptTemplate: (s) => `Run a seeder ___ (${s}) before entering the field.`, answer: 'calibration', topic: 'field-operations', uz: 'kalibrlash — calibration' },
  { stem: 'LUBRICATE', promptTemplate: (s) => `Daily bearing ___ (${s}) prevents friction wear.`, answer: 'lubrication', topic: 'maintenance', uz: 'moylash — lubrication' },
  { stem: 'INSPECT', promptTemplate: (s) => `Perform a morning safety ___ (${s}) around the tractor.`, answer: 'inspection', topic: 'maintenance', uz: 'koʻrik — inspection' },
  { stem: 'VENTILATE', promptTemplate: (s) => `Turn on workshop exhaust ___ (${s}) before welding.`, answer: 'ventilation', topic: 'safety', uz: 'shamollatish — ventilation' },
  { stem: 'COMPACT', promptTemplate: (s) => `Low tire inflation prevents soil ___ (${s}).`, answer: 'compaction', topic: 'field-operations', uz: 'zichlanish — compaction' },
  { stem: 'RELY', promptTemplate: (s) => `Regular oil changes make diesel engines more ___ (${s}).`, answer: 'reliable', topic: 'engine', uz: 'ishonchli — reliable' },
  { stem: 'EFFICIENT', promptTemplate: (s) => `Clean air filters boost fuel ___ (${s}).`, answer: 'efficiency', topic: 'precision-ag', uz: 'samaradorlik — efficiency' },
];

const PREPOSITION_SCENARIOS: Array<{
  sentencePrefix: string;
  sentenceSuffix: string;
  correct: string;
  distractors: [string, string, string];
  topic: string;
  uz: string;
}> = [
  { sentencePrefix: 'Clean air passes', sentenceSuffix: 'the air filter element.', correct: 'through', distractors: ['above', 'under', 'during'], topic: 'engine', uz: 'Filtr ichidan oʻtish — through' },
  { sentencePrefix: 'The fuel injector sprays diesel mist', sentenceSuffix: 'the cylinder.', correct: 'into', distractors: ['at', 'between', 'from'], topic: 'engine', uz: 'Ichkariga purkash — into' },
  { sentencePrefix: 'Park the tractor', sentenceSuffix: 'level ground before checking the dipstick.', correct: 'on', distractors: ['into', 'through', 'among'], topic: 'maintenance', uz: 'Tekis yuza ustida — on level ground' },
  { sentencePrefix: 'Tighten the rear axle nuts', sentenceSuffix: 'a calibrated torque wrench.', correct: 'with', distractors: ['at', 'over', 'until'], topic: 'tools', uz: 'Asbob bilan — with' },
  { sentencePrefix: 'A PTO shaft is used', sentenceSuffix: 'driving a rotary mower.', correct: 'for', distractors: ['to', 'by', 'of'], topic: 'hydraulics', uz: '-ing oldidan "for" keladi' },
  { sentencePrefix: 'Please email the spare parts quote', sentenceSuffix: 'Friday afternoon.', correct: 'by', distractors: ['through', 'into', 'across'], topic: 'business', uz: 'Muddatgacha — by Friday' },
];

const SECOND_CONDITIONAL_CASES: Array<{
  pastAction: string;
  resultBase: string;
  topic: string;
}> = [
  { pastAction: 'installed solar soil sensors', resultBase: 'save 20% of pump water', topic: 'precision-ag' },
  { pastAction: 'bought an NDVI mapping drone', resultBase: 'spot dry wheat zones in twenty minutes', topic: 'precision-ag' },
  { pastAction: 'fitted self-cleaning radiator fans', resultBase: 'avoid chaff overheating in June', topic: 'engine' },
  { pastAction: 'carried a compact torque wrench kit', resultBase: 'tighten field repairs accurately', topic: 'tools' },
];

function makeMcOptions(
  correctText: string,
  distractors: readonly string[],
  rng: SeededRng
): { options: Array<{ id: string; text: string }>; correctId: string } {
  const unique = Array.from(new Set([correctText, ...distractors])).slice(0, 4);
  const shuffled = rng.shuffle(unique);
  const ids = ['a', 'b', 'c', 'd'] as const;
  const options = shuffled.map((text, idx) => ({ id: ids[idx] ?? 'a', text }));
  const correctId = options.find((o) => o.text === correctText)?.id ?? 'a';
  return { options, correctId };
}

function makeSimpleHints(uz: string, en: string, ru: string): LocalizedText[] {
  return [
    { uz, en, ru },
    {
      uz: 'Gap egasi (birlik/koʻplik) va zamon koʻrsatkichini tekshiring.',
      en: 'Check subject number and the verb tense pattern.',
      ru: 'Проверьте число подлежащего и время глагола.',
    },
    {
      uz: 'Toʻldirilgan gapni boshidan oxirigacha oʻqib mantiqan tekshiring.',
      en: 'Read the completed technical sentence from start to finish.',
      ru: 'Прочитайте готовое техническое предложение целиком.',
    },
  ];
}

function buildTemplates(): QuestionTemplate[] {
  const templates: QuestionTemplate[] = [];

  // 1-10: Present Simple & Morphology across Machine Actions (singular vs plural)
  MACHINE_ACTIONS.slice(0, 10).forEach((slot, idx) => {
    templates.push({
      id: `tpl_ps_sg_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: slot.topic,
      errorCategory: 'subject-verb-agreement',
      difficulty: 2,
      build: (rng, serial) => {
        const verb3 = thirdPerson(slot.actionBase);
        const ing = `${slot.actionBase}ing`;
        const { options, correctId } = makeMcOptions(
          verb3,
          [slot.actionBase, ing, pastTense(slot.actionBase)],
          rng
        );
        const subj = withArticle(slot.machine, true);
        return {
          id: `gen_tpl_ps_sg_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: slot.topic,
          tags: ['generated', slot.topic, 'present-simple'],
          prompt: `${subj} ___ ${slot.objectPhrase}.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `Birlik ega («${subj}») bilan Present Simpleda feʼlga -s/-es qoʻshiladi: "${verb3}".`,
            en: `With singular subject "${subj}", Present Simple takes "${verb3}".`,
            ru: `В 3-м лице ед. ч. («${subj}») глагол в Present Simple принимает форму «${verb3}».`,
          },
          hints: makeSimpleHints(
            `Ega «${subj}» birlikda — 3-shaxs feʼlini tanlang.`,
            `Subject "${subj}" is singular third person.`,
            `Подлежащее «${subj}» в единственном числе.`
          ),
          difficulty: 2,
          points: 10,
          source: 'generated',
          errorCategory: 'subject-verb-agreement',
          generatedMeta: { templateId: `tpl_ps_sg_${idx + 1}`, slots: { machine: slot.machine, verb: verb3 } },
        };
      },
    });
  });

  // 11-16: Plural Nouns & Base Verb Agreement
  MACHINE_ACTIONS.slice(10, 16).forEach((slot, idx) => {
    templates.push({
      id: `tpl_ps_pl_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: slot.topic,
      errorCategory: 'plural',
      difficulty: 2,
      build: (rng, serial) => {
        const pluralSubj = pluralize(slot.machine);
        const capSubj = pluralSubj[0]!.toUpperCase() + pluralSubj.slice(1);
        const verb3 = thirdPerson(slot.actionBase);
        const { options, correctId } = makeMcOptions(
          slot.actionBase,
          [verb3, `is ${slot.actionBase}`, `${slot.actionBase}ing`],
          rng
        );
        return {
          id: `gen_tpl_ps_pl_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: slot.topic,
          tags: ['generated', slot.topic, 'plural'],
          prompt: `Modern ${pluralSubj} ___ ${slot.objectPhrase}.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `Koʻplikdagi ega («${capSubj}») bilan Present Simpleda feʼlning asosiy shakli («${slot.actionBase}») ishlatiladi.`,
            en: `Plural subject "Modern ${pluralSubj}" uses the base verb "${slot.actionBase}".`,
            ru: `С подлежащим во множественном числе («${capSubj}») используется форма «${slot.actionBase}».`,
          },
          hints: makeSimpleHints(
            `Ega «${pluralSubj}» koʻplikda.`,
            `Subject "${pluralSubj}" is plural.`,
            `Подлежащее во множественном числе.`
          ),
          difficulty: 2,
          points: 10,
          source: 'generated',
          errorCategory: 'plural',
          generatedMeta: { templateId: `tpl_ps_pl_${idx + 1}`, slots: { subject: pluralSubj } },
        };
      },
    });
  });

  // 17-24: Article a/an with strict vowel/consonant lexicon
  LEXICON_NOUNS.slice(0, 8).forEach((entry, idx) => {
    templates.push({
      id: `tpl_art_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: entry.topic,
      errorCategory: 'article',
      difficulty: 2,
      build: (rng, serial) => {
        const correctArt = aOrAn(entry.singular);
        const wrongArt = correctArt === 'an' ? 'a' : 'an';
        const nounPick = rng.pick(LEXICON_NOUNS);
        const art = aOrAn(nounPick.singular);
        const other = art === 'an' ? 'a' : 'an';
        const { options, correctId } = makeMcOptions(art, [other, 'those', 'many'], rng);
        const actor = rng.pick(['The technician', 'An engineer', 'Our instructor']);
        const verb = rng.pick(['checks', 'inspects', 'calibrates', 'cleans']);
        return {
          id: `gen_tpl_art_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: nounPick.topic,
          tags: ['generated', nounPick.topic, 'article'],
          prompt: `${actor} ${verb} ___ ${nounPick.singular} before field work.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `«${nounPick.singular}» soʻzi ${art === 'an' ? 'unli' : 'undosh'} tovush bilan boshlangani uchun birlikda «${art}» qoʻyiladi.`,
            en: `"${nounPick.singular}" starts with a ${art === 'an' ? 'vowel' : 'consonant'} sound, so use "${art}".`,
            ru: `Слово «${nounPick.singular}» начинается с ${art === 'an' ? 'гласного' : 'согласного'} звука -> «${art}».`,
          },
          hints: makeSimpleHints(
            `«${nounPick.singular}» soʻzining boshlangʻich tovushiga qarang (tovush muhim, harf emas).`,
            `Check the opening pronunciation of "${nounPick.singular}" (${wrongArt} would clash).`,
            `Проверьте первый звук в «${nounPick.singular}».`
          ),
          difficulty: 2,
          points: 10,
          source: 'generated',
          errorCategory: 'article',
          generatedMeta: { templateId: `tpl_art_${idx + 1}`, slots: { noun: nounPick.singular, article: art } },
        };
      },
    });
  });

  // 25-30: Zero Conditional Engineering Facts
  ZERO_COND_FACTS.forEach((fact, idx) => {
    templates.push({
      id: `tpl_zero_cond_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: fact.topic,
      errorCategory: 'conditional',
      difficulty: 3,
      build: (rng, serial) => {
        const subjectNoun = rng.pick(['the engine', 'the system', 'friction', 'grain', 'spray']);
        const { options, correctId } = makeMcOptions(
          fact.baseVerb,
          [fact.wrongPast, `will ${fact.wrongPast}`, `is ${fact.baseVerb}`],
          rng
        );
        return {
          id: `gen_tpl_zero_cond_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: fact.topic,
          tags: ['generated', fact.topic, 'zero-conditional'],
          prompt: `${fact.cond}, ${subjectNoun} ___ immediately.`,
          options,
          correct: [correctId],
          explanation: { uz: fact.uz, en: fact.en, ru: fact.ru },
          hints: makeSimpleHints(
            'Doimiy texnik qonuniyat uchun Zero Conditional (If + Present, Present Simple) qoʻllanadi.',
            'Zero Conditional uses Present Simple in both clauses.',
            'Условное предложение 0-го типа требует Present Simple в обеих частях.'
          ),
          difficulty: 3,
          points: 12,
          source: 'generated',
          errorCategory: 'conditional',
          generatedMeta: { templateId: `tpl_zero_cond_${idx + 1}`, slots: { cond: fact.cond } },
        };
      },
    });
  });

  // 31-38: Comparatives (-er vs more)
  COMPARATIVE_PAIRS.forEach((pair, idx) => {
    templates.push({
      id: `tpl_comp_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: pair.topic,
      errorCategory: 'comparative',
      difficulty: 2,
      build: (rng, serial) => {
        const correct = pair.isLong
          ? `more ${pair.adj}`
          : pair.adj.endsWith('e')
            ? `${pair.adj}r`
            : `${pair.adj}er`;
        const wrong1 = pair.isLong ? `${pair.adj}er` : `more ${pair.adj}`;
        const wrong2 = pair.isLong ? `most ${pair.adj}` : `${pair.adj}est`;
        const { options, correctId } = makeMcOptions(
          correct,
          [wrong1, wrong2, pair.adj],
          rng
        );
        return {
          id: `gen_tpl_comp_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: pair.topic,
          tags: ['generated', pair.topic, 'comparative'],
          prompt: `${pair.strong} is ___ than ${pair.weak}.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `«than» bilan qiyosiy daraja ishlatiladi: "${correct} than".`,
            en: `Compare two systems with "${correct} than".`,
            ru: `Для сравнения двух систем с союзом than используется «${correct}».`,
          },
          hints: makeSimpleHints(
            '"than" soʻzi qiyosiy darajani talab qiladi.',
            'Look at "than" — choose the comparative form.',
            'Слово "than" указывает на сравнительную степень.'
          ),
          difficulty: 2,
          points: 10,
          source: 'generated',
          errorCategory: 'comparative',
          generatedMeta: { templateId: `tpl_comp_${idx + 1}`, slots: { adj: pair.adj } },
        };
      },
    });
  });

  // 39-46: Present Simple Passive
  PASSIVE_PROCESSES.forEach((proc, idx) => {
    templates.push({
      id: `tpl_passive_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'B1',
      topic: proc.topic,
      errorCategory: 'passive',
      difficulty: 3,
      build: (rng, serial) => {
        const aux = proc.subjectPlural ? 'are' : 'is';
        const pp = pastParticiple(proc.baseVerb);
        const correct = `${aux} ${pp}`;
        const wrongAux = proc.subjectPlural ? 'is' : 'are';
        const { options, correctId } = makeMcOptions(
          correct,
          [`${wrongAux} ${pp}`, `${aux} ${proc.baseVerb}ing`, proc.baseVerb],
          rng
        );
        return {
          id: `gen_tpl_passive_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'B1',
          topic: proc.topic,
          tags: ['generated', proc.topic, 'passive'],
          prompt: `${proc.subject} ___ by ${proc.byPhrase}.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `Majhul nisbat: "${proc.subject}" (${proc.subjectPlural ? 'koʻplik' : 'birlik'}) -> "${correct}".`,
            en: `Present Simple Passive uses "${aux} + ${pp}" with "by ${proc.byPhrase}".`,
            ru: `Пассивный залог: «${correct}» согласуется с подлежащим.`,
          },
          hints: makeSimpleHints(
            'Gap oxirida "by ..." bor — majhul nisbat (be + V3) tanlang.',
            '"by ..." signals passive voice (is/are + past participle).',
            'Предлог "by" указывает на страдательный залог (is/are + V3).'
          ),
          difficulty: 3,
          points: 14,
          source: 'generated',
          errorCategory: 'passive',
          generatedMeta: { templateId: `tpl_passive_${idx + 1}`, slots: { subject: proc.subject } },
        };
      },
    });
  });

  // 47-52: Safety Modals (must / must not)
  MODAL_SAFETY_RULES.forEach((rule, idx) => {
    templates.push({
      id: `tpl_modal_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'B1',
      topic: rule.topic,
      errorCategory: 'modal',
      difficulty: 3,
      build: (rng, serial) => {
        const wrongModal = rule.modal === 'must' ? 'must not' : 'do not have to';
        const { options, correctId } = makeMcOptions(
          `${rule.modal} ${rule.baseVerb}`,
          [`${wrongModal} ${rule.baseVerb}`, `${rule.modal} to ${rule.baseVerb}`, `${rule.modal} ${rule.baseVerb}ing`],
          rng
        );
        return {
          id: `gen_tpl_modal_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'B1',
          topic: rule.topic,
          tags: ['generated', rule.topic, 'modal-safety'],
          prompt: `${rule.subject} ___ ${rule.rest}.`,
          options,
          correct: [correctId],
          explanation: {
            uz: `Modal feʼldan keyin "to" siz asosiy feʼl keladi: "${rule.modal} ${rule.baseVerb}".`,
            en: `Use "${rule.modal} + base verb" (never "to" or "-ing") for strict safety protocols.`,
            ru: `После модального глагола must/must not ставится чистый инфинитив без to: «${rule.modal} ${rule.baseVerb}».`,
          },
          hints: makeSimpleHints(
            'Modal feʼldan keyin "to" ishlatilmaydi. Xavfsizlik qoidasi majburiymi yoki taqiqmi?',
            'Modals take the bare infinitive without "to".',
            'После must не ставится частица to.'
          ),
          difficulty: 3,
          points: 14,
          source: 'generated',
          errorCategory: 'modal',
          generatedMeta: { templateId: `tpl_modal_${idx + 1}`, slots: { modal: rule.modal } },
        };
      },
    });
  });

  // 53-58: Prepositions of motion & workshop tools
  PREPOSITION_SCENARIOS.forEach((p, idx) => {
    templates.push({
      id: `tpl_prep_${idx + 1}`,
      skill: 'grammar',
      type: 'multiple-choice',
      level: 'A2',
      topic: p.topic,
      errorCategory: 'preposition',
      difficulty: 2,
      build: (rng, serial) => {
        const { options, correctId } = makeMcOptions(p.correct, p.distractors, rng);
        return {
          id: `gen_tpl_prep_${idx + 1}_${serial}`,
          type: 'multiple-choice',
          skill: 'grammar',
          level: 'A2',
          topic: p.topic,
          tags: ['generated', p.topic, 'preposition'],
          prompt: `${p.sentencePrefix} ___ ${p.sentenceSuffix}`,
          options,
          correct: [correctId],
          explanation: {
            uz: `${p.uz}.`,
            en: `Standard technical preposition here is "${p.correct}".`,
            ru: `В этом техническом контексте требуется предлог «${p.correct}».`,
          },
          hints: makeSimpleHints(
            p.uz,
            'Think about direction, surface, tool, or deadline meaning.',
            'Определите смысл: направление, поверхность, инструмент или срок.'
          ),
          difficulty: 2,
          points: 10,
          source: 'generated',
          errorCategory: 'preposition',
          generatedMeta: { templateId: `tpl_prep_${idx + 1}`, slots: { prep: p.correct } },
        };
      },
    });
  });

  // 59-64: Word Formation, Specs, Second Conditional, & Fill-blank Vocabulary
  WORD_FORMATION_ITEMS.slice(0, 3).forEach((wf, idx) => {
    templates.push({
      id: `tpl_wf_${idx + 1}`,
      skill: 'writing',
      type: 'word-formation',
      level: 'B1',
      topic: wf.topic,
      errorCategory: 'spelling',
      difficulty: 4,
      build: (rng, serial) => {
        const chosen = rng.pick(WORD_FORMATION_ITEMS);
        return {
          id: `gen_tpl_wf_${idx + 1}_${serial}`,
          type: 'word-formation',
          skill: 'writing',
          level: 'B1',
          topic: chosen.topic,
          tags: ['generated', chosen.topic, 'word-formation'],
          prompt: chosen.promptTemplate(chosen.stem),
          correct: [chosen.answer],
          explanation: {
            uz: `Toʻgʻri soʻz shakli: «${chosen.answer}» (${chosen.uz}).`,
            en: `Form the exact word family term: "${chosen.answer}".`,
            ru: `Правильная форма слова: «${chosen.answer}».`,
          },
          hints: makeSimpleHints(
            `Oʻzbekcha maʼnosi: ${chosen.uz}`,
            `Check if the gap requires a noun (-tion) or adjective (-able).`,
            `Определите нужную часть речи по контексту.`
          ),
          difficulty: 4,
          points: 15,
          source: 'generated',
          errorCategory: 'spelling',
          generatedMeta: { templateId: `tpl_wf_${idx + 1}`, slots: { stem: chosen.stem } },
        };
      },
    });
  });

  // 62-63: Specification Question Structure & Second Conditional
  templates.push({
    id: 'tpl_spec_q',
    skill: 'grammar',
    type: 'multiple-choice',
    level: 'A2',
    topic: 'measurement',
    errorCategory: 'word-order',
    difficulty: 2,
    build: (rng, serial) => {
      const spec = rng.pick(MEASURE_SPECS);
      const correct = `How ${spec.adj} is the ${spec.machine}?`;
      const wrong1 = `How ${spec.adj} the ${spec.machine} is?`;
      const wrong2 = `Is how ${spec.adj} the ${spec.machine}?`;
      const wrong3 = `What ${spec.adj} is the ${spec.machine}?`;
      const { options, correctId } = makeMcOptions(correct, [wrong1, wrong2, wrong3], rng);
      return {
        id: `gen_tpl_spec_q_${serial}`,
        type: 'multiple-choice',
        skill: 'grammar',
        level: 'A2',
        topic: spec.topic,
        tags: ['generated', 'measurement', 'question-order'],
        prompt: `Pick the grammatically accurate question if the answer is "${spec.valueText}":`,
        options,
        correct: [correctId],
        explanation: {
          uz: `Oʻlchov savoli tartibi: How + sifat + is + ega? ("${correct}").`,
          en: `Correct question word order: How + adjective + is + subject?`,
          ru: `Правильный порядок вопроса: How + прилагательное + is + подлежащее?`,
        },
        hints: makeSimpleHints(
          '"How + sifat + is + ega" tartibini tanlang.',
          '"is" comes right after "How + adjective".',
          'Поставьте "is" сразу после "How + прилагательное".'
        ),
        difficulty: 2,
        points: 10,
        source: 'generated',
        errorCategory: 'word-order',
        generatedMeta: { templateId: 'tpl_spec_q', slots: { machine: spec.machine } },
      };
    },
  });

  templates.push({
    id: 'tpl_second_cond',
    skill: 'grammar',
    type: 'multiple-choice',
    level: 'B1',
    topic: 'precision-ag',
    errorCategory: 'conditional',
    difficulty: 4,
    build: (rng, serial) => {
      const sc = rng.pick(SECOND_CONDITIONAL_CASES);
      const farmSubject = rng.pick(['our cooperative', 'local farms', 'the field team']);
      const correct = 'would';
      const { options, correctId } = makeMcOptions(
        correct,
        ['will have', 'did', 'were'],
        rng
      );
      return {
        id: `gen_tpl_second_cond_${serial}`,
        type: 'multiple-choice',
        skill: 'grammar',
        level: 'B1',
        topic: sc.topic,
        tags: ['generated', sc.topic, 'second-conditional'],
        prompt: `If ${farmSubject} ${sc.pastAction}, operators ___ ${sc.resultBase}.`,
        options,
        correct: [correctId],
        explanation: {
          uz: '2-shartli gap (gipotetik innovatsiya): If + Past Simple, would + asosiy feʼl.',
          en: 'Second Conditional pairs a Past Simple if-clause with "would + base verb".',
          ru: 'Во 2-м типе условия после Past Simple ставится «would + инфинитив».',
        },
        hints: makeSimpleHints(
          'Shart qismida oʻtgan zamon feʼli bor -> "would" tanlang.',
          'Past tense in the if-clause signals Second Conditional.',
          'Глагол в Past Simple в условии требует "would".'
        ),
        difficulty: 4,
        points: 15,
        source: 'generated',
        errorCategory: 'conditional',
        generatedMeta: { templateId: 'tpl_second_cond', slots: { action: sc.pastAction } },
      };
    },
  });

  // 64: Audio Listen-Choose generated dynamically from technical lexicon
  templates.push({
    id: 'tpl_listen_lexicon',
    skill: 'listening',
    type: 'listen-choose',
    level: 'A2',
    topic: 'machines',
    errorCategory: 'listening-detail',
    difficulty: 2,
    build: (rng, serial) => {
      const picked = rng.shuffle(LEXICON_NOUNS).slice(0, 4);
      const target = picked[0]!;
      const { options, correctId } = makeMcOptions(
        target.singular,
        picked.slice(1).map((x) => x.singular),
        rng
      );
      return {
        id: `gen_tpl_listen_lexicon_${serial}`,
        type: 'listen-choose',
        skill: 'listening',
        level: 'A2',
        topic: target.topic,
        tags: ['generated', target.topic, 'listening'],
        prompt: `Listen carefully to the instruction and choose the component named:`,
        audioText: `Please inspect ${withArticle(target.singular)} before starting the shift.`,
        options,
        correct: [correctId],
        explanation: {
          uz: `Audioga koʻra «${target.singular}» tekshirilishi kerak edi.`,
          en: `The audio asked to inspect "${target.singular}".`,
          ru: `В аудио просили осмотреть «${target.singular}».`,
        },
        hints: makeSimpleHints(
          'Ovozli koʻrsatmada "inspect a/an..." dan keyingi soʻzga quloq soling.',
          'Listen right after the verb "inspect".',
          'Слушайте слово сразу после глагола inspect.'
        ),
        difficulty: 2,
        points: 12,
        source: 'generated',
        errorCategory: 'listening-detail',
        generatedMeta: { templateId: 'tpl_listen_lexicon', slots: { target: target.singular } },
      };
    },
  });

  return templates;
}

export const QUESTION_TEMPLATES: QuestionTemplate[] = buildTemplates();
