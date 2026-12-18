import type { CEFRLevel, ErrorCategory, Question, QuestionType } from '@/src/types';

type ReadingTuple = readonly [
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

function buildReadingQs(rows: readonly ReadingTuple[]): Question[] {
  return rows.map((r) => ({
    id: r[0],
    type: r[1],
    skill: 'reading',
    level: r[2],
    topic: r[3],
    tags: [r[3], r[2], 'reading'],
    prompt: r[5],
    options: r[6] ? r[6].map((o) => ({ ...o })) : undefined,
    correct: [...r[7]],
    explanation: { uz: r[8], en: r[9], ru: r[10] },
    hints: [
      { uz: r[11], en: r[12], ru: r[13] },
      {
        uz: 'Matndagi kalit raqam va sabab-natijaga diqqat qiling.',
        en: 'Scan the passage for numbers and cause-effect keywords.',
        ru: 'Найдите в тексте точные числа и причинно-следственные связи.',
      },
      {
        uz: 'Xulosa chiqarishdan oldin ikkita gapni solishtiring.',
        en: 'Compare two adjacent sentences before picking the inference.',
        ru: 'Сопоставьте соседние предложения перед выбором вывода.',
      },
    ],
    difficulty: r[2] === 'A2' ? 2 : 3,
    points: r[2] === 'A2' ? 12 : 16,
    source: 'bank',
    errorCategory: r[4],
  }));
}

const READING_ROWS: readonly ReadingTuple[] = [
  // News quiz questions referenced in src/data/news/news.ts
  ['q_news_1', 'multiple-choice', 'A2', 'precision-ag', 'reading-detail', 'According to the GPS Auto-Steer news brief, what problem happens when drivers lack guidance?', mc('They overlap field passes and waste fuel, seeds, and fertilizer', 'Their tractor tires deflate instantly', 'They cannot start the diesel engine', 'Combine augers stop spinning'), ['a'], 'Yoʻnaltirishsiz haydovchilar ikki oʻtishni ustma-ust qoʻyib, yoqilgʻi va urugʻni isrof qiladi.', 'Without guidance, overlapping passes waste diesel fuel, seeds, and fertilizer.', 'Без навигации проходы перекрываются, что ведёт к перерасходу топлива и семян.', '"overlap" soʻzi haqidagi gapga qarang.', 'Check what "overlap" wastes in the news text.', 'Найдите в заметке упоминание перекрытий (overlap).'],
  ['q_news_2', 'true-false', 'A2', 'precision-ag', 'reading-detail', 'True or False: GPS auto-steer systems only work in bright afternoon sunlight.', [
    { id: 'true', text: 'True' },
    { id: 'false', text: 'False' },
  ], ['false'], 'Notoʻgʻri: GPS bilan traktor hatto changda va tunda ham ishlay oladi.', 'False — tractors follow the digital line accurately even in dust or at night.', 'Неверно: с GPS трактор идёт по линии даже в пыли и ночью.', 'Maqolaning oxirgi gapini oʻqing.', 'Re-read the final sentence about dust and night.', 'Перечитайте последнее предложение о пыли и ночи.'],
  ['q_news_3', 'multiple-choice', 'A2', 'precision-ag', 'reading-detail', 'In the Agricultural Drones article, how fast can technicians scan a 200-hectare field?', mc('In twenty minutes', 'In twelve hours', 'In three weeks', 'In two days'), ['a'], 'Mutaxassislar 200 gektar dalani yigirma daqiqada dronda koʻzdan kechiradi.', 'Technicians fly agricultural drones over 200 hectares in twenty minutes.', 'Агродрон облетает 200 га за двадцать минут.', 'Matndagi vaqt raqamini toping.', 'Find the number of minutes in the second sentence.', 'Найдите время в минутах во втором предложении.'],

  // Reading passages referenced in src/data/practice/scenarios.ts
  ['q_read_1', 'multiple-choice', 'A2', 'crops', 'reading-detail', 'Why do combine operators sharpen dull header blades before June harvest?', mc('To slice dry brittle stalks cleanly without dropping kernels', 'To increase fuel consumption on roads', 'To heat up the grain tank', 'To widen tractor tracks'), ['a'], 'Oʻtkir pichoq quruq poyalarni toza kesib, don toʻkilishini kamaytiradi.', 'Sharp cutter bars slice dry wheat cleanly so kernels stay in the heads.', 'Острые ножи чисто срезают сухие стебли, снижая осыпание зерна.', 'Moʻrt poyalar haqidagi gapga qarang.', 'Look for "brittle" and "kernels" in the passage.', 'Ищите слова brittle и kernels.'],
  ['q_read_2', 'multiple-choice', 'A2', 'machines', 'reading-inference', 'Which component inside the combine separates wheat kernels from chaff and straw?', mc('The threshing drum', 'The unloading auger', 'The rear axle', 'The drawbar pin'), ['a'], 'Yanchish barabani (threshing drum) donni somon va qipiqdan ajratadi.', 'The rotating threshing drum separates clean wheat from straw and chaff.', 'Молотильный барабан отделяет чистое зерно от половы и соломы.', 'Matndagi toʻrtinchi gapni oʻqing.', 'Read the sentence describing the internal cylinder.', 'Прочитайте описание внутреннего узла.'],
  ['q_read_3', 'multiple-choice', 'B1', 'maintenance', 'reading-detail', 'Why do tractor manuals schedule maintenance by engine hours rather than calendar days?', mc('Dust, heavy loads, and heat wear lubricants steadily during actual operation', 'Calendars cannot count weeks in summer', 'Filters rust faster when tractors stay parked', 'Fuel tanks change size every month'), ['a'], 'Chang, ogʻir yuklama va issiq moylarni real ishlash soatlari davomida eskiradi.', 'Operating hours reflect real engine stress from dust, heat, and pulling loads.', 'Моточасы отражают реальную нагрузку от пыли, жары и тяги.', 'Ikkinchi gapdagi "because" qismiga qarang.', 'Look after "because" in sentence two.', 'Ищите пояснение после "because".'],
  ['q_read_4', 'multiple-choice', 'B1', 'maintenance', 'reading-inference', 'How much on annual repair budgets can farms save by sticking to scheduled maintenance?', mc('Up to thirty percent', 'Exactly ninety percent', 'Only two percent', 'Zero percent'), ['a'], 'Rejali TXK yillik taʼmir xarajatlarini 30% gacha kamaytiradi.', 'Consistent scheduled maintenance saves up to 30% on annual repairs.', 'Соблюдение графика ТО экономит до 30% годового бюджета на ремонт.', 'Matndagi foiz koʻrsatkichini toping.', 'Find the percentage mentioned in sentence three.', 'Найдите процент в третьем предложении.'],
  ['q_read_5', 'multiple-choice', 'B1', 'field-operations', 'reading-detail', 'Why do uneven fields waste large volumes of irrigation water?', mc('Low zones flood while high zones stay too dry', 'Laser receivers break irrigation pipes', 'RTK satellites evaporate surface water', 'Soil compaction speeds up rainfall'), ['a'], 'Notekis dalada past joylar suvga botadi, tepaliklar esa quruq qoladi.', 'Low spots flood while high spots stay dry on unleveled land.', 'Низкие участки затапливаются, а возвышенности остаются сухими.', 'Birinchi gapga qarang.', 'Read the opening sentence.', 'Прочитайте первое предложение.'],
  ['q_read_6', 'true-false', 'B1', 'precision-ag', 'reading-inference', 'True or False: RTK auto-steer and section control cut seed waste while protecting crop yields.', [
    { id: 'true', text: 'True' },
    { id: 'false', text: 'False' },
  ], ['true'], 'Toʻgʻri: avtomatik seksiya boshqaruvi hosildorlikni tushirmasdan urugʻ va yoqilgʻini tejaydi.', 'True — the passage notes lower expenses without lowering yield.', 'Верно: затраты снижаются без падения урожайности.', 'Oxirgi gapni oʻqing.', 'Check the final words: "without lowering yield".', 'Проверьте концовку последнего предложения.'],

  // Standalone short technical reading snippets
  ['q_read_7', 'multiple-choice', 'A2', 'safety', 'reading-detail', 'Manual Excerpt: "Wait 15 minutes until engine coolant temperature drops below 50°C before checking radiator level." What should a student do first?', mc('Let the engine cool down for 15 minutes', 'Open the radiator cap immediately', 'Add cold water to the hot exhaust', 'Start the PTO at 1,000 RPM'), ['a'], 'Avval dvigatel 15 daqiqa davomida 50°C dan pastgacha sovishini kutish kerak.', 'Wait 15 minutes for coolant to cool safely below 50°C.', 'Нужно подождать 15 минут до остывания антифриза ниже 50°C.', 'Matndagi birinchi feʼlga qarang: "Wait 15 minutes".', 'Focus on the time instruction.', 'Следуйте временному требованию.'],
  ['q_read_8', 'multiple-choice', 'B1', 'business', 'reading-detail', 'Dealer Notice: "Part #OIL-902 is out of stock until Tuesday; however, OEM equivalent #OIL-905 is available for immediate pickup." What can the farm do today?', mc('Pick up compatible OEM filter #OIL-905 today', 'Wait until Tuesday with zero options', 'Install a water hose instead', 'Return the invoice'), ['a'], '#OIL-905 muqobil original qismini bugunoq olib ketish mumkin.', 'OEM equivalent #OIL-905 is ready for immediate pickup today.', 'Аналог OEM #OIL-905 доступен к выдаче немедленно.', 'Ikkinchi qismni oʻqing: "however...".', 'Check what is available immediately.', 'Посмотрите, что доступно сразу.'],
  ['q_read_9', 'multiple-choice', 'B1', 'field-operations', 'reading-inference', 'Bulletin: "Wind gusts rose from 3 m/s to 7 m/s at 11:00 AM. Boom sprayer operators parked along the headland." Why did operators stop?', mc('Wind speed exceeded the safe 5 m/s spray-drift limit', 'The fuel tank filled automatically', 'Combine headers needed mowing', 'Grain silo fans started'), ['a'], 'Shamol 5 m/s xavfsiz chegaradan oshib, 7 m/s ga yetdi.', '7 m/s exceeds the 5 m/s wind threshold, creating chemical spray drift.', 'Скорость ветра 7 м/с превысила безопасный порог 5 м/с.', 'Purkash uchun maksimal shamol tezligini eslang (5 m/s).', 'Remember the 5 m/s wind threshold.', 'Вспомните порог 5 м/с для опрыскивания.'],
  ['q_read_10', 'multiple-choice', 'B1', 'hydraulics', 'reading-detail', 'Service Spec: "Torque rear hub bolts to 320 Nm in a star pattern; re-check after 10 engine hours." When must bolts be checked again?', mc('After 10 hours of tractor work', 'Never after installation', 'Every 500 kilograms', 'Only in winter'), ['a'], '10 moto-soat ishlagandan keyin qayta tortib tekshirish lozim.', 'Re-torque wheel hub bolts after the first 10 engine hours.', 'Повторная протяжка выполняется через 10 моточасов.', 'Oxirgi raqamga qarang.', 'Look at the final phrase.', 'Смотрите последнюю фразу.'],
];

export const READING_BANK_QUESTIONS: Question[] = buildReadingQs(READING_ROWS);
