import type { CEFRLevel, ErrorCategory, Question, QuestionType } from '@/src/types';

type GrammarTuple = readonly [
  id: string,
  type: QuestionType,
  level: CEFRLevel,
  topic: string,
  errorCat: ErrorCategory,
  prompt: string,
  options: ReadonlyArray<{ id: string; text: string }> | undefined,
  correct: readonly string[],
  uzExp: string,
  enExp: string,
  ruExp: string,
  uzHint: string,
  enHint: string,
  ruHint: string,
];

function mc(a: string, b: string, c: string, d: string) {
  return [
    { id: 'a', text: a },
    { id: 'b', text: b },
    { id: 'c', text: c },
    { id: 'd', text: d },
  ];
}

function buildGrammarQs(rows: readonly GrammarTuple[]): Question[] {
  return rows.map((r) => ({
    id: r[0],
    type: r[1],
    skill: 'grammar',
    level: r[2],
    topic: r[3],
    tags: [r[3], r[2], 'grammar', r[4]],
    prompt: r[5],
    options: r[6] ? r[6].map((o) => ({ ...o })) : undefined,
    correct: [...r[7]],
    explanation: { uz: r[8], en: r[9], ru: r[10] },
    hints: [
      { uz: r[11], en: r[12], ru: r[13] },
      {
        uz: `Grammatik fokus: ${r[4].replace(/-/g, ' ')}. Ega va zamonga qarang.`,
        en: `Focus on ${r[4].replace(/-/g, ' ')}. Check the subject and time marker.`,
        ru: `Обратите внимание на правило: ${r[4].replace(/-/g, ' ')}.`,
      },
      {
        uz: 'Texnik jumlani ovoz chiqarib oʻqib koʻring.',
        en: 'Read the full technical sentence aloud to test agreement.',
        ru: 'Прочитайте всё предложение целиком, проверяя согласование.',
      },
    ],
    difficulty: r[2] === 'A2' ? 2 : 4,
    points: r[2] === 'A2' ? 10 : 15,
    source: 'bank',
    errorCategory: r[4],
  }));
}

const GRAMMAR_ROWS: readonly GrammarTuple[] = [
  // Referenced in demoUsers errorNotebook
  ['q_bank_art_1', 'multiple-choice', 'A2', 'hydraulics', 'article', 'A mechanic checks ___ hydraulic hose before starting the tractor.', mc('a', 'an', 'theses', 'those'), ['a'], '«hydraulic» soʻzi undosh /h/ tovushi bilan boshlanadi, shuning uchun «a» ishlatiladi.', 'Use "a" before words starting with a pronounced consonant sound like /h/ in "hydraulic".', 'Перед согласным звуком /h/ в слове "hydraulic" используется артикль "a".', 'Birinchi harf tovushiga qarang: /h/.', 'Pronounce "hydraulic" — /h/ is a consonant sound.', 'Произнесите: /h/ — согласный звук.',],

  // Articles & Plurals & Subject-Verb Agreement (A2)
  ['q_gram_1', 'multiple-choice', 'A2', 'machines', 'article', 'An engineer inspects ___ alternator belt inside the engine bay.', mc('an', 'a', 'many', 'two'), ['a'], '«alternator» unli tovush bilan boshlangani uchun birlikda «an» ishlatiladi.', 'Use "an" before singular countable nouns starting with a vowel sound ("alternator").', 'Перед гласным звуком в начале слова "alternator" ставится артикль "an".', 'Birinchi tovush unlimi yoki undoshmi?', 'Check the opening sound of "alternator".', 'Посмотрите на начальный звук слова "alternator".'],
  ['q_gram_2', 'multiple-choice', 'A2', 'machines', 'article', 'Keep ___ hour meter log inside the operator cab.', mc('an', 'a', 'these', 'few'), ['a'], '«hour» soʻzida h oʻqilmaydi (/ˈaʊər/), shuning uchun «an» qoʻyiladi!', '"Hour" begins with a silent "h" and a vowel sound, so use "an".', 'В слове "hour" буква h немая, слово начинается с гласного звука -> "an".', 'Diqqat: "hour" soʻzida "h" talaffuz qilinmaydi!', 'Notice the silent "h" in "hour".', 'Буква h в слове hour не читается.'],
  ['q_gram_3', 'multiple-choice', 'A2', 'machines', 'subject-verb-agreement', 'A four-furrow plough ___ heavy clay soil cleanly.', mc('turns', 'turn', 'turning', 'are turn'), ['a'], 'Birlik ega ("A four-furrow plough") bilan Present Simpleda feʼlga -s qoʻshiladi.', 'Singular third-person subject ("A plough") takes -s: "turns".', 'С подлежащим в 3-м лице ед. числа ("A plough") добавляется -s -> turns.', 'Ega birlikdami yoki koʻplikdami?', 'Check whether "plough" is singular.', 'Проверьте число подлежащего.'],
  ['q_gram_4', 'multiple-choice', 'A2', 'machines', 'subject-verb-agreement', 'Two rear hydraulic cylinders ___ the front loader bucket.', mc('lift', 'lifts', 'lifting', 'is lift'), ['a'], 'Koʻplik ega ("Two cylinders") bilan feʼlga -s qoʻshilmaydi.', 'Plural subject ("Two hydraulic cylinders") takes the base verb "lift".', 'С подлежащим во множественном числе используется форма без -s: lift.', 'Cylinders — koʻplik.', '"Two cylinders" is plural.', 'Подлежащее во множественном числе.'],
  ['q_gram_5', 'multiple-choice', 'A2', 'machines', 'plural', 'All combine ___ must be sharpened before June harvest.', mc('knives', 'knifes', 'knife', 'knive'), ['a'], '-f / -fe bilan tugagan soʻzlar koʻplikda -ves ga oʻzgaradi: knife -> knives.', 'Nouns ending in -fe change to -ves in the plural: knife -> knives.', 'Существительные на -fe во множественном числе меняют окончание на -ves: knives.', 'Birlik shakli "knife".', 'Irregular plural of "knife".', 'Множественное число от knife.'],
  ['q_gram_6', 'error-correction', 'A2', 'machines', 'subject-verb-agreement', 'Find and type the corrected verb: "A combine harvester clean and separates grain in one pass."', undefined, ['cleans'], 'Ega birlikda ("A combine harvester") boʻlgani uchun "cleans" boʻlishi kerak.', 'Use third-person singular "cleans" to match "separates".', 'Требуется форма 3-го лица ед. числа "cleans" по аналогии с "separates".', '"separates" ga qarab birinchi feʼlni tuzating.', 'Look at "clean" next to "separates".', 'Исправьте первый глагол clean.'],
  ['q_gram_7', 'ordering', 'A2', 'machines', 'word-order', 'Put the words in the right technical sentence order:', [
    { id: 'w1', text: 'The' },
    { id: 'w2', text: 'tractor' },
    { id: 'w3', text: 'pulls' },
    { id: 'w4', text: 'a' },
    { id: 'w5', text: 'heavy' },
    { id: 'w6', text: 'plough.' },
  ], ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'], 'Ingliz tilida qatʼiy tartib: Ega + Feʼl + Toʻldiruvchi (S + V + O).', 'Follow Subject + Verb + Object order: The tractor pulls a heavy plough.', 'Порядок слов: Подлежащее + Сказуемое + Дополнение.', 'Ega -> feʼl -> sifat + ot.', 'Start with "The tractor...".', 'Начните с подлежащего "The tractor".'],
  ['q_gram_8', 'multiple-choice', 'A2', 'measurement', 'word-order', 'Choose the correct specification question:', mc('How wide is the boom sprayer?', 'How wide the boom sprayer is?', 'Is how wide the boom sprayer?', 'What wide is the boom sprayer?'), ['a'], 'Savol tartibi: How + sifat + is + ega?', 'Use "How + adjective + is/are + subject?" for measurements.', 'Порядок вопроса: How + прилагательное + is/are + подлежащее.', '"is" egadan oldin turadi.', 'Put "is" before "the boom sprayer".', 'Поставьте "is" перед подлежащим.'],

  // Engine: Prepositions & Zero Conditional (A2)
  ['q_gram_9', 'multiple-choice', 'A2', 'engine', 'preposition', 'Pressurized diesel sprays ___ the hot combustion chamber.', mc('into', 'on', 'under', 'between'), ['a'], 'Ichkariga yoʻnalish uchun "into" predlogi ishlatiladi.', 'Use "into" to describe fuel spraying inside a chamber.', 'Предлог "into" указывает направление внутрь камеры сгорания.', 'Ichkariga kirish yoʻnalishi.', 'Direction entering inside.', 'Направление внутрь.'],
  ['q_gram_10', 'multiple-choice', 'A2', 'engine', 'preposition', 'Clean air passes ___ the air filter before reaching the turbocharger.', mc('through', 'under', 'above', 'over'), ['a'], 'Filtr yoki quvur ichidan oʻtish — "through".', 'Air passes "through" a filter element.', 'Воздух проходит «сквозь / через» фильтр — through.', 'Biror qism orqali oʻtish.', 'Meaning: from one side of the filter to the other.', 'Значение «сквозь».'],
  ['q_gram_11', 'multiple-choice', 'A2', 'engine', 'conditional', 'If chaff blocks the radiator screen, the engine ___.', mc('overheats', 'overheated', 'will overheated', 'is overheat'), ['a'], '0-shartli gap (umumiy texnik haqiqat): If + Present, Present Simple.', 'Zero Conditional uses Present Simple in both clauses for scientific facts.', 'В условных предложениях 0-го типа в обеих частях используется Present Simple.', 'Doimiy fizik qonuniyat.', 'Always true scientific fact -> Present Simple.', 'Всегда верный факт -> Present Simple.'],
  ['q_gram_12', 'multiple-choice', 'A2', 'engine', 'preposition', 'Park the tractor ___ level ground before pulling out the dipstick.', mc('on', 'into', 'through', 'during'), ['a'], 'Tekis yuzada — "on level ground".', 'Always use the preposition "on" with "level ground" / surfaces.', 'С поверхностью (level ground) употребляется предлог "on".', 'Yuza ustida turish.', 'Surface preposition.', 'Предлог поверхности.'],
  ['q_gram_13', 'fill-blank', 'A2', 'engine', 'tense', 'Always ___ (wipe) the oil dipstick with a clean cloth before reading the level.', undefined, ['wipe'], 'Buyruq mayli (Imperative) feʼlning asosiy shaklida boʻladi.', 'Imperative instructions use the base verb form ("wipe").', 'Повелительное наклонение требует начальной формы глагола ("wipe").', 'Qoʻshimchasiz asosiy feʼl.', 'Base form of the verb.', 'Инфинитив без to.'],
  ['q_gram_14', 'error-correction', 'A2', 'engine', 'word-order', 'Correct the safety instruction: "Open never a hot radiator cap while steaming." -> Type the fixed 2-word opening.', undefined, ['never open'], '"Never" va "Always" buyruq maylidagi feʼldan oldin turadi: "Never open...".', 'Place frequency adverbs like "never" before the imperative verb: "Never open...".', 'Слово "never" ставится перед глаголом в повелительном наклонении: "Never open...".', 'Soʻz tartibini almashtiring.', 'Swap the first two words.', 'Поменяйте местами первые два слова.'],

  // Hydraulics: Comparatives, Superlatives & Purpose (A2-B1)
  ['q_gram_15', 'multiple-choice', 'A2', 'hydraulics', 'comparative', 'A hydraulic jack is much ___ than a manual screw jack.', mc('stronger', 'more strong', 'strongest', 'strongly'), ['a'], 'Bir boʻgʻinli sifatda "-er + than" qoʻllanadi ("stronger than").', 'Short adjective "strong" takes -er ("stronger than"), never "more strong".', 'Короткое прилагательное "strong" образует форму "stronger than".', 'Qisqa sifatga -er qoʻshiladi.', 'One-syllable adjective -> add -er.', 'Односложное прилагательное + -er.'],
  ['q_gram_16', 'multiple-choice', 'A2', 'hydraulics', 'comparative', 'Electronic depth control is ___ than manual lever adjustment.', mc('more accurate', 'accurater', 'most accurate', 'accurate'), ['a'], 'Koʻp boʻgʻinli sifatda "more + sifat + than" ishlatiladi.', 'Long adjectives like "accurate" take "more accurate than".', 'Длинные прилагательные образуют сравнение через "more + прилагательное".', 'Uzun sifat oldidan "more" keladi.', 'Multi-syllable adjective -> use "more".', 'Многосложное прилагательное -> more.'],
  ['q_gram_17', 'multiple-choice', 'A2', 'hydraulics', 'comparative', 'Low gear delivers ___ pulling force for heavy subsoiling.', mc('the highest', 'higher', 'most high', 'the more high'), ['a'], 'Orttirma daraja: the + qisqa sifat + -est ("the highest").', 'Use "the + -est" for superlatives of short adjectives.', 'Превосходная степень короткого прилагательного: the + -est.', 'Eng yuqori daraja.', 'Superlative form.', 'Превосходная степень.'],
  ['q_gram_18', 'multiple-choice', 'A2', 'hydraulics', 'preposition', 'A three-point hitch is used ___ lifting rear farm implements.', mc('for', 'to', 'by', 'with'), ['a'], '"used for + -ing" tuzilmasi vazifani bildiradi (lifting -> -ing).', 'Use "used for + verb-ing" or "used to + base verb".', 'Перед герундием (-ing) ставится предлог "for".', 'Keyingi soʻz "lifting" (-ing bilan).', 'Look at "-ing" on "lifting".', 'Обратите внимание на -ing в слове lifting.'],
  ['q_gram_19', 'multiple-choice', 'A2', 'hydraulics', 'preposition', 'Tighten all rear lug nuts evenly ___ a calibrated torque wrench.', mc('with', 'of', 'at', 'until'), ['a'], 'Asbob vositasi uchun "with" predlogi qoʻyiladi.', 'Use "with" before the tool used to do mechanical work.', 'Для указания инструмента действия используется предлог "with".', 'Asbob yordamida bajarish.', 'Instrument preposition.', 'Предлог инструмента.'],

  // Tools & Requests (A2)
  ['q_gram_20', 'multiple-choice', 'A2', 'tools', 'word-order', 'Which workshop request is both polite and grammatically correct?', mc('Could you pass the feeler gauge, please?', 'Could you passing the feeler gauge?', 'Can pass you the feeler gauge?', 'Please could you to pass the feeler gauge?'), ['a'], 'Modal "Could you + asosiy feʼl" (to va -ing siz) ishlatiladi.', 'Follow "Could you + base verb" without "to" or "-ing".', 'После "Could you" идёт инфинитив без to.', 'Could + ega + oddiy feʼl.', 'Base verb after "Could you".', 'Начальная форма глагола после Could.'],
  ['q_gram_21', 'multiple-choice', 'A2', 'tools', 'article', 'Measure the piston clearance: it reads ___ millimeter.', mc('zero point three five', 'zero comma three five', 'point zero three five', 'zero dot thirty-five'), ['a'], 'Ingliz texnik matnida 0.35 "zero point three five" deb oʻqiladi.', 'Decimals use "point", and each digit after it is read individually.', 'Десятичная точка в английском читается как "point", цифры раздельно.', 'Nuqta = "point".', 'Use "point" and single digits.', 'Используйте "point" и отдельные цифры.'],
  ['q_gram_22', 'fill-blank', 'A2', 'tools', 'word-order', 'Hold the angle grinder ___ (firm) with both hands while cutting bolts.', undefined, ['firmly'], 'Feʼlni tasvirlovchi ravishga "-ly" qoʻshiladi: firm -> firmly.', 'Adverbs of manner modify actions: hold + firmly.', 'Наречие образа действия от firm — firmly.', '-ly qoʻshing.', 'Add -ly to the adjective.', 'Добавьте -ly.'],

  // Maintenance: Present Perfect, Past Simple, Modals of Deduction, Connectors (B1)
  ['q_gram_23', 'multiple-choice', 'B1', 'maintenance', 'tense', 'Azizbek has ___ drained the old engine oil and fitted a new filter.', mc('already', 'yet', 'yesterday', 'ago'), ['a'], 'Tasdiq Present Perfect gapda "already" (allaqachon) yordamchi feʼldan keyin keladi.', 'Use "already" in affirmative Present Perfect updates; "yet" goes at the end of negatives/questions.', 'В утвердительном Present Perfect используется "already".', 'Tasdiq gap.', 'Affirmative Present Perfect.', 'Утвердительное предложение.'],
  ['q_gram_24', 'multiple-choice', 'B1', 'maintenance', 'tense', 'Have you bled the air from the fuel filter housing ___?', mc('yet', 'already', 'since', 'last'), ['a'], 'Savol va inkor Present Perfect gap oxirida "yet" (hali) ishlatiladi.', '"Yet" appears at the end of questions and negative Present Perfect sentences.', 'В вопросах Present Perfect в конце предложения ставится "yet".', 'Savol oxirida turadi.', 'End of a Present Perfect question.', 'В конце вопроса Present Perfect.'],
  ['q_gram_25', 'multiple-choice', 'B1', 'maintenance', 'tense', 'Yesterday afternoon, the combine gearbox ___ making a loud grinding noise.', mc('started', 'has started', 'starts', 'will starting'), ['a'], 'Aniq oʻtgan vaqt ("Yesterday afternoon") bilan Past Simple ("started") ishlatiladi.', 'Specific finished past time ("Yesterday") requires Past Simple, not Present Perfect.', 'С точным указанием времени в прошлом ("Yesterday") нужен Past Simple.', 'Kecha tushdan keyin — tugallangan oʻtgan vaqt.', 'Finished past time expression.', 'Завершённый момент в прошлом.'],
  ['q_gram_26', 'multiple-choice', 'B1', 'maintenance', 'modal', 'Black smoke is pouring out under load. The air filter ___ be clogged.', mc('might', 'mustnʼt', 'does', 'was having'), ['a'], 'Ehtimoliy texnik sababni aytishda "might / could be" qoʻllanadi.', 'Use "might be" or "could be" to express a likely fault cause.', 'Для предположения причины поломки подходит модальный глагол "might".', 'Taxmin bildiruvchi modal feʼl.', 'Modal of possibility.', 'Модальный глагол предположения.'],
  ['q_gram_27', 'multiple-choice', 'B1', 'maintenance', 'writing-structure', 'The fuel filter was blocked with wax; ___, the engine stalled on the hill.', mc('therefore', 'because', 'however', 'although'), ['a'], 'Sababdan keyingi natijani kiritishda "; therefore," ishlatiladi.', 'Use "; therefore," to introduce the result following a cause.', 'Слово "therefore" («поэтому / следовательно») вводит следствие.', '"shuning uchun / natijada" maʼnosi.', 'Means "as a result".', 'Означает «поэтому».'],
  ['q_gram_28', 'multiple-choice', 'B1', 'maintenance', 'writing-structure', 'The battery voltage read 12.6 V; ___, the corroded clamp stopped current flow.', mc('however', 'therefore', 'because', 'so'), ['a'], 'Kutilmagan qarama-qarshilikni bildirishda "; however," (biroq) ishlatiladi.', 'Use "however" to contrast a good measurement with a remaining problem.', '"However" («однако») вводит противоречие.', 'Qarama-qarshilik bogʻlovchisi.', 'Contrast connector.', 'Союз противопоставления.'],
  ['q_gram_29', 'error-correction', 'B1', 'maintenance', 'tense', 'Correct the tense error: "Last Tuesday, the mechanic has replaced both alternator belts." -> Type the fixed verb.', undefined, ['replaced'], '"Last Tuesday" aniq oʻtgan vaqt boʻlgani uchun "has replaced" emas, Past Simple "replaced" boʻlishi kerak.', 'Use Past Simple "replaced" with finished time "Last Tuesday".', 'С указанием "Last Tuesday" нужен Past Simple "replaced".', '"has" ni olib tashlang.', 'Remove "has" for Past Simple.', 'Уберите "has".'],

  // Safety: Modals & Modal Passive & First Conditional (B1)
  ['q_gram_30', 'multiple-choice', 'B1', 'safety', 'modal', 'You ___ step over a spinning PTO shaft under any condition.', mc('must not', 'do not have to', 'might', 'could'), ['a'], 'Qatʼiy xavfsizlik taqiqi — "must not / mustnʼt".', 'Strict safety bans require "must not" (prohibition), not "donʼt have to" (no need).', 'Строгий запрет выражается через "must not" (в отличие от donʼt have to).', 'Taqiq! "donʼt have to" notoʻgʻri.', 'Prohibition vs optional.', 'Запрет, а не «не обязательно».'],
  ['q_gram_31', 'multiple-choice', 'B1', 'safety', 'passive', 'The ignition key must ___ before mechanics clear a jammed header.', mc('be removed', 'remove', 'removing', 'been remove'), ['a'], 'Modal majhul nisbat: must + be + V3 ("must be removed").', 'Modal passive structure is: modal + be + past participle.', 'Страдательный залог с модальным глаголом: must be + V3.', 'Passive: must + be + V3.', 'Modal + be + past participle.', 'Modal + be + причастие III.'],
  ['q_gram_32', 'multiple-choice', 'B1', 'safety', 'conditional', 'If a mechanic works under a tractor without support stands, the axle ___ fall.', mc('can', 'would have', 'is', 'fell'), ['a'], '1-shartli gap (real ogohlantirish): If + Present, will / can + verb.', 'First Conditional warnings pair Present Simple with "will / can + base verb".', 'Предупреждения (1-й тип): If + Present, will/can + инфинитив.', 'Real kelajak ogohlantirishi.', 'Real warning -> First Conditional.', 'Реальное предупреждение -> 1-й тип.'],
  ['q_gram_33', 'ordering', 'B1', 'safety', 'word-order', 'Arrange the workshop safety sign correctly:', [
    { id: 's1', text: 'Safety' },
    { id: 's2', text: 'goggles' },
    { id: 's3', text: 'must' },
    { id: 's4', text: 'be' },
    { id: 's5', text: 'worn' },
    { id: 's6', text: 'here.' },
  ], ['s1', 's2', 's3', 's4', 's5', 's6'], 'Ega ("Safety goggles") + must + be + V3 ("worn") + joy ("here.").', 'Modal passive word order: Safety goggles must be worn here.', 'Порядок: Safety goggles must be worn here.', 'SHHV nomi bilan boshlang.', 'Start with "Safety goggles...".', 'Начните со слов "Safety goggles".'],
  ['q_gram_34', 'multiple-choice', 'B1', 'safety', 'modal', 'The hydraulic hose has already been tested today, so you ___ test it again.', mc('donʼt have to', 'mustnʼt', 'must', 'cannot'), ['a'], 'Shart emas / majburiy emas maʼnosida "donʼt have to" ishlatiladi.', 'Use "donʼt have to" when an extra step is unnecessary (not forbidden).', '"Donʼt have to" означает «нет необходимости».', 'Qayta qilish shart emas.', 'Means "it is not necessary".', '«Нет необходимости».'],

  // Field Ops & Passive Voice & Relative Clauses (B1)
  ['q_gram_35', 'multiple-choice', 'B1', 'field-operations', 'passive', 'Wheat seeds ___ evenly into the furrow by the precision metering unit.', mc('are placed', 'is place', 'places', 'placing'), ['a'], 'Koʻplik ega ("Wheat seeds") + Present Simple Passive: "are placed".', 'Plural passive subject ("Wheat seeds") takes "are + past participle".', 'Во множественном числе пассива используется "are + V3".', 'Seeds (koʻplik) + majhul nisbat.', 'Plural + Present Passive.', 'Множественное число + пассив.'],
  ['q_gram_36', 'multiple-choice', 'B1', 'field-operations', 'passive', 'Compacted hardpan soil ___ broken by a deep subsoiler after harvest.', mc('is', 'are', 'were be', 'has'), ['a'], '"Soil" sanalmaydigan birlik ot, shuning uchun "is broken".', 'Uncountable "soil" takes singular passive "is broken".', 'Неисчисляемое "soil" согласуется в единственном числе: is broken.', 'Soil — sanalmaydigan ot (is).', '"Soil" is uncountable singular.', '"Soil" — неисчисляемое.'],
  ['q_gram_37', 'multiple-choice', 'B1', 'field-operations', 'conditional', 'Do not spray crop chemicals ___ wind speed stays below 5 m/s.', mc('unless', 'if', 'because', 'during'), ['a'], '"unless" = "agar ...masa" (shart chegarasi).', '"Unless" means "except if / if not" for safety thresholds.', '"Unless" означает «если не».', '"agar past boʻlmasa" maʼnosi.', 'Means "except if".', 'Значит «если не».'],
  ['q_gram_38', 'multiple-choice', 'B1', 'crops', 'word-order', 'A grain silo is a tall steel tower ___ dry wheat is stored safely.', mc('where', 'which', 'who', 'what'), ['a'], 'Joy/inshoot ichida sodir boʻladigan harakat uchun "where" nisbiy olmoshi ishlatiladi.', 'Use "where" for locations inside which an action happens ("stored safely").', 'Для места, в котором происходит действие, используется "where".', 'Joyni bildiruvchi nisbiy olmosh.', 'Location clause -> "where".', 'Для места -> "where".'],
  ['q_gram_39', 'multiple-choice', 'B1', 'crops', 'word-order', 'Use a digital moisture meter ___ tests wheat kernels in ten seconds.', mc('that', 'where', 'who', 'whom'), ['a'], 'Qurilma/buyum egasi boʻlgan nisbiy gapda "that" yoki "which" ishlatiladi.', 'Use "that" or "which" for things and tools.', 'Для приборов и предметов используется "that" или "which".', 'Buyum uchun nisbiy olmosh.', 'Relative pronoun for tools.', 'Относительное местоимение для прибора.'],

  // Precision Ag & Business: Second Conditional, Future, Indirect Questions (B1)
  ['q_gram_40', 'multiple-choice', 'B1', 'precision-ag', 'conditional', 'If our farm installed solar soil sensors, we ___ save irrigation water.', mc('would', 'will have', 'saved', 'are'), ['a'], '2-shartli gap (If + Past Simple, would + verb).', 'Second Conditional pairs Past Simple ("installed") with "would + verb".', '2-й тип условия: If + Past Simple, would + глагол.', 'Past Simple bilan "would" keladi.', '"installed" -> Second Conditional.', '"installed" указывает на 2-й тип.'],
  ['q_gram_41', 'multiple-choice', 'B1', 'precision-ag', 'word-order', 'Auto-steer guidance allows operators ___ straight field passes at night.', mc('to drive', 'drive', 'driving', 'drove'), ['a'], '"allow + kimsa + to + feʼl" tuzilmasi majburiy to talab qiladi.', 'The verb pattern is "allow someone TO do something".', 'Глагол allow требует частицы to: allow operators to drive.', '"allow" dan keyin "to + feʼl" keladi.', 'Pattern: allow + object + to + verb.', 'Шаблон: allow + объект + to + глагол.'],
  ['q_gram_42', 'multiple-choice', 'B1', 'business', 'word-order', 'Choose the polite indirect business email question:', mc('Could you confirm whether the filter is in stock?', 'Could you confirm is the filter in stock?', 'Could you confirm whether is the filter in stock?', 'Confirm could you if in stock filter?'), ['a'], 'Bilvosita savolda "whether + ega + feʼl" tartibi saqlanadi.', 'Indirect questions keep normal statement order: "whether the filter IS in stock".', 'В косвенном вопросе сохраняется прямой порядок слов: whether + подлежащее + глагол.', '"the filter" soʻzidan keyin "is" keladi.', 'Statement order after "whether".', 'Прямой порядок слов после whether.'],
  ['q_gram_43', 'fill-blank', 'B1', 'business', 'preposition', 'Please reply ___ Friday with a price quote for two fuel injectors.', undefined, ['by'], 'Muddatdan kechikmasdan — "by Friday".', 'Use "by + deadline" for "no later than Friday".', 'Для крайнего срока используется предлог "by" («не позднее пятницы»).', 'Muddat chegarasi.', 'Deadline preposition ("no later than").', 'Крайний срок.'],
  ['q_gram_44', 'error-correction', 'B1', 'precision-ag', 'conditional', 'Fix the Second Conditional verb: "If the cooperative buys an NDVI drone, engineers would find crop stress sooner." -> Type the fixed Past Simple verb.', undefined, ['bought'], '"would find" Second Conditional boʻlgani uchun shart qismida Past Simple "bought" kerak.', 'Match "would find" with Past Simple "bought" in the if-clause.', 'При "would find" в условии требуется Past Simple — "bought".', '"buys" ni oʻtgan zamonga oʻtkazing.', 'Change "buys" to Past Simple.', 'Замените "buys" на Past Simple.'],
  ['q_gram_45', 'multiple-choice', 'B1', 'business', 'collocation', 'Which verb naturally pairs with "an order" for spare tractor parts?', mc('place', 'make', 'do', 'say'), ['a'], 'Ingliz tilida buyurtma berish — "place an order".', 'The standard business collocation is "place an order".', 'Устойчивое выражение — "place an order" (разместить заказ).', '"place ... order" birikmasi.', 'Standard collocation: ___ an order.', 'Устойчивая коллокация с order.'],
  ['q_gram_46', 'multiple-choice', 'B1', 'maintenance', 'collocation', 'Choose the correct collocation: Mechanics ___ a safety inspection before harvest.', mc('perform', 'tell', 'say', 'build'), ['a'], 'Tekshiruv oʻtkazish — "perform / conduct an inspection".', 'Collocation: perform (or carry out) a safety inspection.', 'Коллокация: perform an inspection (провести осмотр).', 'Qaysi feʼl "inspection" bilan birga keladi?', 'Verb meaning "carry out".', 'Глагол «проводить» осмотр.'],
  ['q_gram_47', 'multiple-choice', 'A2', 'machines', 'tense', 'Right now, our technician ___ replacing a worn hydraulic seal in bay two.', mc('is', 'are', 'does', 'were'), ['a'], '"Right now" hozirgi davomli zamon (Present Continuous): is + -ing.', '"Right now" signals Present Continuous: singular "technician" + "is".', 'Маркер "Right now" требует Present Continuous: is replacing.', 'Hozir ayni damda.', 'Happening right now.', 'Прямо сейчас.'],
  ['q_gram_48', 'multiple-choice', 'A2', 'tools', 'preposition', 'Put the heavy wrench back ___ the workbench after tightening the bolts.', mc('on', 'into', 'at', 'through'), ['a'], 'Dastgoh / stol yuzasiga qoʻyish — "on the workbench".', 'Tools rest "on" a workbench surface.', 'На поверхность верстака — "on the workbench".', 'Yuza ustiga.', 'Surface preposition.', 'На поверхность.'],
];

export const GRAMMAR_BANK_QUESTIONS: Question[] = buildGrammarQs(GRAMMAR_ROWS);
