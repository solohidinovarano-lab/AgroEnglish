import type { CEFRLevel, ErrorCategory, Question, QuestionType } from '@/src/types';

type ListenTuple = readonly [
  id: string,
  type: QuestionType,
  level: CEFRLevel,
  topic: string,
  errorCat: ErrorCategory,
  prompt: string,
  audioText: string,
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

function buildListenQs(rows: readonly ListenTuple[]): Question[] {
  return rows.map((r) => ({
    id: r[0],
    type: r[1],
    skill: 'listening',
    level: r[2],
    topic: r[3],
    tags: [r[3], r[2], 'listening'],
    prompt: r[5],
    audioText: r[6],
    options: r[7] ? r[7].map((o) => ({ ...o })) : undefined,
    correct: [...r[8]],
    explanation: { uz: r[9], en: r[10], ru: r[11] },
    hints: [
      { uz: r[12], en: r[13], ru: r[14] },
      {
        uz: 'Ovoz tezligini 0.8x ga pasaytirib qayta tinglashingiz mumkin.',
        en: 'Replay the audio at 0.8x speed if you missed a number or part name.',
        ru: 'Вы можете воспроизвести аудио повторно на скорости 0.8x.',
      },
      {
        uz: 'Birinchi navbatda asosiy feʼl va birliklarga eʼtibor bering.',
        en: 'Focus on the action verb and measurement unit.',
        ru: 'Слушайте ключевой глагол действия и единицы измерения.',
      },
    ],
    difficulty: r[2] === 'A2' ? 2 : 3,
    points: r[2] === 'A2' ? 12 : 15,
    source: 'bank',
    errorCategory: r[4],
  }));
}

const LISTEN_ROWS: readonly ListenTuple[] = [
  ['q_listen_1', 'listen-choose', 'A2', 'engine', 'listening-detail', 'Listen to the audio briefing and pick the first item checked before cranking.', 'First, pull out the oil dipstick and verify that oil reaches the safe mark.', mc('Oil dipstick level', 'Hydraulic quick coupler', 'Sprayer boom nozzle', 'Grain auger blade'), ['a'], 'Audio koʻrsatmada birinchi boʻlib moy shchupi (oil dipstick) tekshiriladi.', 'The speaker says: "First, pull out the oil dipstick...".', 'В аудиозаписи первым проверяют масляный щуп.', '"First..." soʻzidan keyingi detalni eshiting.', 'Listen right after the word "First".', 'Слушайте сразу после слова First.'],
  ['q_listen_2', 'listen-choose', 'A2', 'engine', 'listening-detail', 'Listen carefully: what blocks the radiator screen during dry harvest?', 'Inspect the alternator drive belt with your thumb and check the radiator screen for dry straw chaff.', mc('Dry straw chaff', 'Wet seed fertilizer', 'Cold gear oil', 'Clean rainwater'), ['a'], 'Quruq somon qipigʻi (dry straw chaff) radiator toʻrini yopib qoʻyishi mumkin.', 'Dry straw chaff accumulates on radiator screens.', 'Сухая полова (dry straw chaff) забивает сетку радиатора.', 'Oxirgi ikki soʻzga quloq soling.', 'Listen closely to the final three words.', 'Обратите внимание на концовку фразы.'],
  ['q_listen_3', 'listen-choose', 'B1', 'safety', 'listening-detail', 'Where should a mechanic put the ignition key during Lockout/Tagout?', 'Always disengage the PTO, turn off the ignition, put the key in your pocket, and attach a lockout tag.', mc('In their own pocket', 'On top of the rear tire', 'Inside the grain tank', 'Next to the fuel filter'), ['a'], 'Kalitni choʻntakka solish (put the key in your pocket) boshqa birov yoqib yuborishining oldini oladi.', 'Pocket the key so nobody can restart the tractor accidentally.', 'Положите ключ в карман, чтобы исключить случайный запуск.', 'Yoʻnalishga quloq soling: "put the key...".', 'Listen for where the key goes.', 'Послушайте, куда убрать ключ.'],
  ['q_listen_4', 'listen-choose', 'B1', 'safety', 'listening-detail', 'What must mechanics lower before reaching inside a lifted combine header?', 'Always lower mechanical cylinder safety stops before clearing jammed stalks.', mc('Mechanical cylinder safety stops', 'Tire air pressure', 'Combine reel height', 'Gearbox oil drain'), ['a'], 'Koʻtarilgan jatka silindrining mexanik tayanch qulflarini tushirish shart.', 'Engage cylinder safety stops before touching a raised header.', 'Опустите механические упоры гидроцилиндров перед работой под жаткой.', '"safety stops" birikmasini tinglang.', 'Listen for "cylinder safety ___".', 'Слушайте слова после cylinder safety.'],
  ['q_listen_5', 'dictation', 'A2', 'tools', 'spelling', 'Listen and type the exact two-word tool name:', 'torque wrench', undefined, ['torque wrench'], 'Moment kaliti — torque wrench.', 'Exact spelling: torque wrench.', 'Правильно: torque wrench.', 'Ikki soʻz: t... w...', 'First word ends in -que.', 'Первое слово начинается на t..., второе — wrench.'],
  ['q_listen_6', 'dictation', 'A2', 'hydraulics', 'spelling', 'Listen and type the exact two-word safety component:', 'relief valve', undefined, ['relief valve'], 'Saqlovchi klapan — relief valve.', 'Exact spelling: relief valve.', 'Правильно: relief valve.', 'r-e-l-i-e-f va v-a-l-v-e.', 'Remember "i" before "e" in relief.', 'Запомните написание relief.'],
  ['q_listen_7', 'listen-choose', 'A2', 'machines', 'listening-detail', 'Listen to the workshop announcement: what engine speed is requested for PTO work?', 'Please run tractor number three at one thousand eight hundred RPM for the rotary mower PTO.', mc('1,800 RPM', '540 RPM', '800 RPM', '2,400 RPM'), ['a'], 'Audio eʼlonda 1,800 RPM (one thousand eight hundred RPM) soʻralgan.', '1,800 RPM is stated in the audio.', 'В аудио названы 1800 об/мин.', 'Ming sakkiz yuz raqamini eshiting.', 'Listen for "one thousand eight hundred".', 'Слушайте "one thousand eight hundred".'],
  ['q_listen_8', 'listen-choose', 'B1', 'measurement', 'listening-detail', 'Listen to the diagnostic multimeter reading:', 'Check the alternator output; our multimeter shows fourteen point two volts while idling.', mc('14.2 volts', '12.6 volts', '4.2 volts', '40.2 volts'), ['a'], 'Multimetr 14.2 volt (fourteen point two) koʻrsatmoqda.', 'The speaker reports 14.2 volts.', 'Названо значение 14.2 вольта.', '"fourteen point two" ni ajrating.', 'Fourteen = 14.', 'Fourteen — это 14.'],
  ['q_listen_9', 'dictation', 'B1', 'maintenance', 'spelling', 'Listen and type the exact workshop service phrase:', 'air filter', undefined, ['air filter'], 'Havo filtri — air filter.', 'Exact spelling: air filter.', 'Правильно: air filter.', 'Ikki qisqa soʻz.', 'Two short words.', 'Два простых слова.'],
  ['q_listen_10', 'listen-choose', 'B1', 'precision-ag', 'listening-detail', 'Listen to the field radio check-in: what happened on row three?', 'Alert: the blockage sensor reports zero seed flow on row three. Stop and clean the opener.', mc('Row three seed tube is blocked', 'Fuel tank is overheated', 'Hydraulic hose is leaking', 'RTK signal is at 2 cm'), ['a'], '3-qator urugʻ trubasi tiqilib qolgani haqida datchik xabar berdi.', 'Blockage sensor detected zero seed flow on row three.', 'Датчик зафиксировал засор семяпровода третьего ряда.', '"zero seed flow" iborasiga eʼtibor bering.', 'Listen for "blockage sensor" and row number.', 'Слушайте номер ряда и причину.'],
];

export const LISTENING_BANK_QUESTIONS: Question[] = buildListenQs(LISTEN_ROWS);
