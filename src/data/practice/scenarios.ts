import type { CEFRLevel, LocalizedText } from '@/src/types';

export interface RolePlayScenario {
  id: string;
  level: CEFRLevel;
  title: LocalizedText;
  setting: LocalizedText;
  partnerRole: LocalizedText;
  lines: Array<{
    speaker: 'partner' | 'you';
    textEn: string;
    translation: LocalizedText;
    choices?: string[];
  }>;
}

export interface ReadingPassage {
  id: string;
  unitId: string;
  level: CEFRLevel;
  title: LocalizedText;
  bodyEn: string;
  translation: LocalizedText;
  questionIds: string[];
}

export interface ListeningTrack {
  id: string;
  unitId: string;
  level: CEFRLevel;
  title: LocalizedText;
  scriptEn: string;
  translation: LocalizedText;
  questionIds: string[];
}

export interface WritingPromptSpec {
  id: string;
  unitId: string;
  level: CEFRLevel;
  title: LocalizedText;
  instructions: LocalizedText;
  minWords: number;
  targetWords: string[];
  sentenceStarters: string[];
}

export interface SafetyHazardSpot {
  id: string;
  x: number;
  y: number;
  title: LocalizedText;
  hazardEn: string;
  ruleOptions: Array<{ id: string; textEn: string; isCorrect: boolean }>;
  explanation: LocalizedText;
}

export const ROLE_PLAY_SCENARIOS: RolePlayScenario[] = [
  {
    id: 'rp-shift-handover',
    level: 'A2',
    title: {
      uz: 'Smena topshirish: Traktor holati',
      en: 'Morning Shift Handover at the Tractor Bay',
      ru: 'Утренняя передача смены у трактора',
    },
    setting: {
      uz: 'Ustaxona hovlisi, soat 07:00',
      en: 'Farm Machinery Yard, 07:00 AM',
      ru: 'Машинный двор, 07:00 утра',
    },
    partnerRole: { uz: 'Bosh mexanik', en: 'Lead Mechanic', ru: 'Старший механик' },
    lines: [
      {
        speaker: 'partner',
        textEn: 'Good morning! Did you check the tractor engine oil and coolant before starting?',
        translation: {
          uz: 'Xayrli tong! Ishga tushirishdan oldin dvigatel moyi va sovutish suyuqligini tekshirdingizmi?',
          en: 'Good morning! Did you check oil and coolant?',
          ru: 'Доброе утро! Вы проверили масло и охлаждающую жидкость перед запуском?',
        },
      },
      {
        speaker: 'you',
        textEn: 'Yes, I checked the dipstick on level ground. The oil level is right between MIN and MAX.',
        translation: {
          uz: 'Ha, tekis joyda shchupni tekshirdim. Moy darajasi MIN va MAX orasida.',
          en: 'Yes, oil level is between MIN and MAX.',
          ru: 'Да, проверил щуп на ровной площадке. Уровень между MIN и MAX.',
        },
        choices: [
          'Yes, I checked the dipstick on level ground. The oil level is right between MIN and MAX.',
          'Yes, I checked the tractor cab with a hammer.',
          'No, I will inspect the alternator belt after sunset.',
        ],
      },
      {
        speaker: 'partner',
        textEn: 'Good work. One more thing: is the three-point hitch locked for the plough?',
        translation: {
          uz: 'Barakalla. Yana bir gap: uch nuqtali osma plug uchun qulflanganmi?',
          en: 'Is the three-point hitch locked for the plough?',
          ru: 'Отлично. И ещё: трёхточечная навеска зафиксирована для плуга?',
        },
      },
      {
        speaker: 'you',
        textEn: 'Yes, both lower links and the top link pin are fastened securely.',
        translation: {
          uz: 'Ha, ikkala pastki tortqi ham, yuqori barmoq ham mahkam qulflangan.',
          en: 'Both lower links and top pin are secure.',
          ru: 'Да, обе нижние тяги и верхний палец надёжно зафиксированы.',
        },
        choices: [
          'Yes, both lower links and the top link pin are fastened securely.',
          'Wait, the fuel tank needs fresh nitrogen.',
          'Yes, I removed the ROPS cab seat belt.',
        ],
      },
    ],
  },
  {
    id: 'rp-parts-order',
    level: 'B1',
    title: {
      uz: 'Diler bilan ehtiyot qism buyurtmasi',
      en: 'Ordering a Spare Hydraulic Hose by Phone',
      ru: 'Заказ гидрошланга у дилера по телефону',
    },
    setting: {
      uz: 'Diler ehtiyot qismlar boʻlimi',
      en: 'Authorized Parts Counter Call',
      ru: 'Звонок в отдел запчастей дилера',
    },
    partnerRole: { uz: 'Ehtiyot qismlar menejeri', en: 'Parts Specialist', ru: 'Менеджер запчастей' },
    lines: [
      {
        speaker: 'partner',
        textEn: 'Hello, AgroService Parts Department. Please tell me your tractor model and part number.',
        translation: {
          uz: 'Salom, AgroService ehtiyot qismlar boʻlimi. Traktor modeli va artikul raqamini ayting.',
          en: 'Please provide your tractor model and part number.',
          ru: 'Здравствуйте, отдел запчастей. Назовите модель трактора и каталожный номер.',
        },
      },
      {
        speaker: 'you',
        textEn: 'We operate an AgroTrac 110. We need two hydraulic hoses, part number HH-804, with quick couplers.',
        translation: {
          uz: 'Bizda AgroTrac 110 traktori bor. Bizga tez ulagichli HH-804 raqamli ikkita gidroshlang kerak.',
          en: 'We need two HH-804 hydraulic hoses with quick couplers.',
          ru: 'У нас трактор AgroTrac 110. Нужны два гидрошланга, артикул HH-804, с быстросъёмными муфтами.',
        },
        choices: [
          'We operate an AgroTrac 110. We need two hydraulic hoses, part number HH-804, with quick couplers.',
          'We lost a wheat silo inside the workshop.',
          'Please send three round bales by air.',
        ],
      },
      {
        speaker: 'partner',
        textEn: 'Both items are in stock at our central warehouse. Would you like a written price quote and express delivery?',
        translation: {
          uz: 'Ikkalasi ham markaziy omborda bor. Narx taklifi va tezkor yetkazib berish kerakmi?',
          en: 'They are in stock. Do you want a quote and express delivery?',
          ru: 'Обе позиции есть на складе. Выслать коммерческое предложение и оформить срочную доставку?',
        },
      },
      {
        speaker: 'you',
        textEn: 'Yes, please email the price quote today. Overnight delivery will prevent harvest downtime.',
        translation: {
          uz: 'Ha, iltimos bugun narx taklifini yuboring. Tungi yetkazish hosil paytidagi toʻxtab qolishning oldini oladi.',
          en: 'Yes, email the quote today for overnight delivery.',
          ru: 'Да, отправьте КП сегодня. Ночная доставка поможет избежать простоя на уборке.',
        },
        choices: [
          'Yes, please email the price quote today. Overnight delivery will prevent harvest downtime.',
          'No, wait until next winter to open the invoice.',
          'Keep the hoses inside the combine grain tank.',
        ],
      },
    ],
  },
  {
    id: 'rp-fault-report',
    level: 'B1',
    title: {
      uz: 'Daladagi nosozlik haqida xabar berish',
      en: 'Reporting Engine Overheating from the Field',
      ru: 'Сообщение о перегреве двигателя с поля',
    },
    setting: {
      uz: 'Bugʻdoy dalasi, soat 14:30',
      en: 'Wheat Harvest Field, 2:30 PM',
      ru: 'Поле пшеницы, 14:30',
    },
    partnerRole: { uz: 'Xizmat koʻrsatish muhandisi', en: 'Service Engineer', ru: 'Сервисный инженер' },
    lines: [
      {
        speaker: 'partner',
        textEn: 'Field Service speaking. What symptom are you seeing on combine number two?',
        translation: {
          uz: 'Dala servis xizmati. 2-kombaynda qanday alomat koʻryapsiz?',
          en: 'What symptom are you seeing on combine two?',
          ru: 'Сервисная служба на связи. Какой симптом у второго комбайна?',
        },
      },
      {
        speaker: 'you',
        textEn: 'The coolant temperature warning light came on, and the gauge shows 102 degrees Celsius.',
        translation: {
          uz: 'Sovutish suyuqligi harorati chirogʻi yondi, koʻrsatkich 102 darajani koʻrsatyapti.',
          en: 'Coolant warning light is on at 102°C.',
          ru: 'Загорелась лампа перегрева охлаждающей жидкости, датчик показывает 102 градуса.',
        },
        choices: [
          'The coolant temperature warning light came on, and the gauge shows 102 degrees Celsius.',
          'The grain tank is painted dark green.',
          'The press wheel has four square bales.',
        ],
      },
      {
        speaker: 'partner',
        textEn: 'Shut down threshing safely, let it idle gently, and check if chaff is blocking the radiator screen.',
        translation: {
          uz: 'Yanchishni xavfsiz toʻxtating, biroz boʻsh yurishda sovuting va radiator toʻrini somon qipigʻi toʻsganini koʻring.',
          en: 'Let it cool gently and check for chaff on the radiator.',
          ru: 'Остановите обмолот, дайте поработать на малых оборотах и проверьте сетку радиатора на полову.',
        },
      },
    ],
  },
  {
    id: 'rp-safety-briefing',
    level: 'B1',
    title: {
      uz: 'Yangi amaliyotchiga xavfsizlik yoʻriqnomasi',
      en: 'Workshop Safety Briefing with a New Intern',
      ru: 'Инструктаж по технике безопасности со стажёром',
    },
    setting: {
      uz: 'Taʼmirlash ustaxonasi',
      en: 'Main Repair Bay',
      ru: 'Главный ремонтный бокс',
    },
    partnerRole: { uz: 'Yangi amaliyotchi', en: 'New Trainee', ru: 'Новый стажёр' },
    lines: [
      {
        speaker: 'partner',
        textEn: 'I am ready to grind this rusty plough bracket. Can I start right away?',
        translation: {
          uz: 'Men zanglagan plug kronshteynini silliqlashga tayyorman. Hoziroq boshlasam boʻladimi?',
          en: 'Ready to grind the rusty bracket. Can I start?',
          ru: 'Я готов зачищать ржавый кронштейн плуга болгаркой. Можно начинать?',
        },
      },
      {
        speaker: 'you',
        textEn: 'Hold on! You must put on safety goggles and ear protection first, and clamp the bracket in a vise.',
        translation: {
          uz: 'Shoshmang! Avval himoya koʻzoynagi va quloqchin taqishingiz hamda detalni tiskiga mahkamlashingiz shart.',
          en: 'Put on goggles and ear protection first, and clamp the part.',
          ru: 'Стоп! Сначала наденьте защитные очки и наушники, а деталь зажмите в тиски.',
        },
        choices: [
          'Hold on! You must put on safety goggles and ear protection first, and clamp the bracket in a vise.',
          'Sure, wear loose cloth gloves next to the spinning drill.',
          'Open the hot radiator cap to cool the grinder.',
        ],
      },
    ],
  },
];

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'read-u1-combine',
    unitId: 'unit-1',
    level: 'A2',
    title: {
      uz: 'Oʻzbekiston dalalarida gʻalla kombayni samaradorligi',
      en: 'How Combine Harvesters Cut Grain Loss in Hot Summers',
      ru: 'Как снизить потери зерна комбайном в жаркое лето',
    },
    bodyEn:
      'During June wheat harvest, field temperatures rise quickly and dry stalks become brittle. Before entering a field, combine operators inspect the cutting header and sharpen dull blades. A sharp cutter bar slices wheat cleanly so grain kernels stay inside the heads instead of falling onto the soil. Inside the machine, the threshing drum rotates at a calibrated speed to separate clean wheat from chaff and straw. Finally, an auger unloads grain smoothly into a waiting farm trailer.',
    translation: {
      uz: 'Iyun oyi gʻalla oʻrimida havo harorati tez koʻtarilib, quruq poyalar moʻrt boʻlib qoladi. Dalaga kirishdan oldin kombaynchilar oʻrish apparati pichoqlarini oʻtkirlaydi. Oʻtkir pichoq boshoqlarni toza kesib, don toʻkilishini kamaytiradi. Ichkarida yanchish barabani toza donni qipiq va somondan ajratadi, shnek esa donni tirkamaga tushiradi.',
      en: 'Sharp blades and calibrated threshing drums prevent grain losses.',
      ru: 'В июне сухие стебли легко осыпаются. До выезда проверяют и затачивают ножи жатки, настраивают частоту вращения молотильного барабана, а шнек перегружает чистое зерно в прицеп.',
    },
    questionIds: ['q_read_1', 'q_read_2'],
  },
  {
    id: 'read-u5-maintenance',
    unitId: 'unit-5',
    level: 'B1',
    title: {
      uz: 'Rejali TXK nega favqulodda taʼmirdan arzon?',
      en: 'Why Scheduled Maintenance Beats Emergency Breakdown Repairs',
      ru: 'Почему плановое ТО выгоднее аварийного ремонта',
    },
    bodyEn:
      'Skipping a twenty-dollar oil filter replacement can destroy a diesel engine worth thousands of dollars. Every tractor manual schedules maintenance by engine hours because dust, heavy pulling, and summer heat age lubricants steadily. Mechanics who drain warm oil at two hundred fifty hours, bleed air after fuel filter swaps, and clean radiator screens save up to thirty percent on annual repair budgets. Good repair logs also prove careful ownership during warranty claims.',
    translation: {
      uz: 'Yigirma dollarlik moy filtrini almashtirishni kechiktirish minglab dollarlik dvigatelni ishdan chiqarishi mumkin. Har bir qoʻllanmada xizmat koʻrsatish moto-soatlar boʻyicha belgilanadi. Har 250 soatda moy almashtirish va radiatorni tozalash yillik taʼmir xarajatlarini 30% gacha tejaydi.',
      en: 'Following engine-hour maintenance logs avoids costly breakdowns and keeps warranties valid.',
      ru: 'Экономия на фильтре может привести к поломке всего дизеля. Обслуживание по моточасам каждые 250 ч снижает годовые затраты на ремонт до 30% и сохраняет гарантию.',
    },
    questionIds: ['q_read_3', 'q_read_4'],
  },
  {
    id: 'read-u8-precision',
    unitId: 'unit-8',
    level: 'B1',
    title: {
      uz: 'Lazer tekislash va RTK bilan suv hamda yoqilgʻini tejash',
      en: 'Combining Laser Leveling with RTK Auto-Steer on Irrigated Farms',
      ru: 'Лазерная планировка и RTK-автопилот на орошаемых полях',
    },
    bodyEn:
      'Uneven fields waste huge amounts of irrigation water because low spots flood while high spots stay dry. By using laser land leveling first, engineers create a gentle, uniform slope across every hectare. Later, tractors equipped with RTK base stations plant rows with two-centimeter accuracy along digital A-B lines. Because automated section control prevents overlap, farms cut seed, fertilizer, and diesel expenses without lowering yield.',
    translation: {
      uz: 'Notekis dalalarda past joylar suvga botib, baland joylar quruq qoladi. Lazerli tekislash dalaga bir tekis qiyalik beradi. Keyinchalik RTK tizimli traktorlar 2 sm aniqlikda qator ochib, avtomatik seksiya boshqaruvi orqali urugʻ va yoqilgʻini tejaydi.',
      en: 'Laser leveling and RTK guidance minimize water, seed, and diesel waste.',
      ru: 'Неровные поля ведут к перерасходу воды. Лазерная планировка выравнивает уклон, а тракторы с RTK и посекционным отключением обеспечивают точность до 2 см и снижают затраты ресурсов.',
    },
    questionIds: ['q_read_5', 'q_read_6'],
  },
];

export const LISTENING_TRACKS: ListeningTrack[] = [
  {
    id: 'listen-u2-engine',
    unitId: 'unit-2',
    level: 'A2',
    title: {
      uz: 'Dvigatelni ishga tushirishdan oldingi 3 ta tekshiruv',
      en: 'Audio Briefing: Three Morning Checks Before Cranking',
      ru: 'Аудиоинструктаж: три утренние проверки перед запуском',
    },
    scriptEn:
      'Before turning the tractor key this morning, complete three quick engine checks. First, pull out the oil dipstick and verify that oil reaches the safe mark. Second, check the plastic coolant tank to make sure antifreeze is visible. Third, inspect the alternator drive belt with your thumb and check the radiator screen for dry straw chaff.',
    translation: {
      uz: 'Bugun ertalab kalitni burashdan oldin uchta tezkor tekshiruvni bajaring: moy shchupini koʻring, sovutish suyuqligi bakini tekshiring va generator tasmasini hamda radiator toʻrini koʻzdan kechiring.',
      en: 'Check dipstick, coolant reservoir, fan belt, and radiator screen before cranking.',
      ru: 'Перед пуском проверьте щуп масла, расширительный бачок антифриза, натяжение ремня генератора и сетку радиатора.',
    },
    questionIds: ['q_listen_1', 'q_listen_2'],
  },
  {
    id: 'listen-u6-safety',
    unitId: 'unit-6',
    level: 'B1',
    title: {
      uz: 'Ustaxona xavfsizligi eʼloni (Lockout/Tagout)',
      en: 'Safety Announcement: Clearing Jammed Machines',
      ru: 'Объявление по ТБ: очистка забившихся узлов',
    },
    scriptEn:
      'Attention mechanics: never reach inside a combine header or baler while the tractor engine or PTO is running. Always disengage the PTO, turn off the ignition, put the key in your pocket, attach a lockout tag to the cab wheel, and lower safety stops before clearing jammed stalks.',
    translation: {
      uz: 'Diqqat mexaniklar: dvigatel yoki QQV ishlayotganda hech qachon jatka yoki press-yigʻuvchi ichiga qoʻl suqmang. Avval QQVni oʻchiring, kalitni choʻntakka soling va Lockout yorligʻini iling.',
      en: 'Shut down, pocket the key, tag the wheel, and lock safety stops before clearing jams.',
      ru: 'Никогда не прочищайте жатку или пресс при работающем двигателе или ВОМ. Отключите ВОМ, заберите ключ и повесьте бирку LOTO.',
    },
    questionIds: ['q_listen_3', 'q_listen_4'],
  },
];

export const WRITING_PROMPTS: WritingPromptSpec[] = [
  {
    id: 'write-u2-inspection',
    unitId: 'unit-2',
    level: 'A2',
    title: {
      uz: 'Smena oldi dvigatel tekshiruvi hisoboti',
      en: 'Pre-Shift Diesel Engine Inspection Report',
      ru: 'Отчёт о предсменном осмотре дизеля',
    },
    instructions: {
      uz: 'Kamida 50 ta inglizcha soʻz yozing: moy darajasi, sovutish suyuqligi, havo filtri va yuritma tasmasi holatini tasvirlang.',
      en: 'Write at least 50 words describing oil dipstick, coolant, air filter, and fan belt checks.',
      ru: 'Напишите не менее 50 слов на английском об осмотре масла, антифриза, воздушного фильтра и ремня.',
    },
    minWords: 50,
    targetWords: ['engine', 'dipstick', 'coolant', 'filter', 'belt'],
    sentenceStarters: [
      'Before starting the tractor, I parked it on level ground and checked...',
      'First, I pulled out the oil dipstick and verified that...',
      'Next, I inspected the radiator coolant and cleaned...',
      'Finally, I pressed the alternator drive belt and confirmed...',
    ],
  },
  {
    id: 'write-u5-fault',
    unitId: 'unit-5',
    level: 'B1',
    title: {
      uz: 'Gidravlik nosozlik boʻyicha ustaxona xulosasi',
      en: 'Hydraulic Fault Diagnosis & Repair Log',
      ru: 'Сервисное заключение по неисправности гидравлики',
    },
    instructions: {
      uz: 'Alomat (Symptom), tekshiruv (Inspection) va chora (Action) boʻlimlari bilan 60+ soʻzli hisobot yozing.',
      en: 'Write 60+ words using Symptom, Inspection, and Action plus connectors (because, therefore).',
      ru: 'Напишите отчёт (60+ слов) по структуре Симптом — Осмотр — Действие с союзами because и therefore.',
    },
    minWords: 60,
    targetWords: ['hydraulic', 'pressure', 'hose', 'reservoir', 'replaced'],
    sentenceStarters: [
      'Symptom: The rear three-point hitch lifted slowly and...',
      'Inspection: We lowered the implement, stopped the engine, and checked...',
      'Action: Because a seal/hose was damaged, we replaced...; therefore, pressure returned to...',
    ],
  },
  {
    id: 'write-u8-parts-email',
    unitId: 'unit-8',
    level: 'B1',
    title: {
      uz: 'Ehtiyot qismlar yetkazib beruvchisiga rasmiy xat',
      en: 'Formal Email Requesting a Spare Parts Price Quote',
      ru: 'Официальное письмо поставщику на расчёт цены запчастей',
    },
    instructions: {
      uz: 'Kamida 55 soʻz yozing. Traktor seriya raqami, artikul (part number), soni, narx taklifi va yetkazib berish muddatini soʻrang.',
      en: 'Write 55+ words requesting stock status, part number quote, and delivery date.',
      ru: 'Напишите письмо от 55 слов с запросом наличия, каталожного номера, цены и срока доставки.',
    },
    minWords: 55,
    targetWords: ['part number', 'in stock', 'quote', 'delivery', 'serial'],
    sentenceStarters: [
      'Dear Parts Department,',
      'Could you please confirm whether part number ... for tractor serial ... is in stock?',
      'Please send a written price quote and tell us how fast express delivery can arrive.',
    ],
  },
];

export const SAFETY_HAZARDS: SafetyHazardSpot[] = [
  {
    id: 'haz-pto-shield',
    x: 82,
    y: 138,
    title: { uz: 'Himoyasiz QQV vali', en: 'Unshielded PTO Shaft', ru: 'Открытый карданный вал ВОМ' },
    hazardEn: 'The rotating PTO shaft has a broken plastic guard near operator access.',
    ruleOptions: [
      { id: 'r1', textEn: 'Replace the cracked PTO safety shield before engaging power.', isCorrect: true },
      { id: 'r2', textEn: 'Run at 1,000 RPM to spin faster past loose clothes.', isCorrect: false },
      { id: 'r3', textEn: 'Step carefully over the spinning shaft to save time.', isCorrect: false },
    ],
    explanation: {
      uz: 'QQV himoya gʻilofi buzilganda valni ishlatish qatʼiyan man etiladi — darhol almashtiring.',
      en: 'Never operate a PTO shaft with a missing or broken safety guard.',
      ru: 'Запрещено включать ВОМ с повреждённым или отсутствующим защитным кожухом.',
    },
  },
  {
    id: 'haz-jack-no-stand',
    x: 162,
    y: 158,
    title: { uz: 'Tayanchsiz domkrat', en: 'Jack Without Support Stands', ru: 'Подъём на домкрате без стоек' },
    hazardEn: 'A heavy tractor axle is lifted only by a hydraulic jack with no steel stands or wheel chocks.',
    ruleOptions: [
      { id: 'r1', textEn: 'Place wheel chocks and rigid steel support stands before working underneath.', isCorrect: true },
      { id: 'r2', textEn: 'Pump the hydraulic jack higher and crawl under quickly.', isCorrect: false },
      { id: 'r3', textEn: 'Support the axle with a plastic bucket.', isCorrect: false },
    ],
    explanation: {
      uz: 'Gidravlik domkrat bosimi tushib ketishi mumkin; shassi ostiga albatta poʻlat tayanch stoyka va gʻildiraklarga bashmak qoʻying.',
      en: 'Hydraulic seals can fail suddenly—always support lifted tractors on steel axle stands.',
      ru: 'Гидравлический домкрат не может служить единственной опорой — ставьте страховочные стойки и противооткатные упоры.',
    },
  },
  {
    id: 'haz-grinder-no-ppe',
    x: 245,
    y: 95,
    title: { uz: 'Koʻzoynaksiz silliqlash va yonuvchi kanistr', en: 'Grinding Sparks Near Fuel', ru: 'Искры от болгарки у канистры' },
    hazardEn: 'Sparks from an angle grinder fly near an open diesel/solvent container while goggles sit unused.',
    ruleOptions: [
      { id: 'r1', textEn: 'Move flammable liquids away and wear safety goggles plus ear protection.', isCorrect: true },
      { id: 'r2', textEn: 'Squint your eyes slightly instead of wearing goggles.', isCorrect: false },
      { id: 'r3', textEn: 'Keep the open fuel can right under the workbench.', isCorrect: false },
    ],
    explanation: {
      uz: 'Uchqunli ishdan oldin yonuvchi suyuqliklarni xavfsiz joyga oling va himoya koʻzoynagi taqing.',
      en: 'Clear flammable containers and wear safety goggles before grinding metal.',
      ru: 'Уберите горючие жидкости из зоны искр и обязательно наденьте защитные очки.',
    },
  },
  {
    id: 'haz-oil-spill',
    x: 295,
    y: 168,
    title: { uz: 'Poldagi moy koʻlmagi', en: 'Slippery Hydraulic Oil Spill', ru: 'Разлив масла на полу бокса' },
    hazardEn: 'Leaking oil creates a slip hazard right next to the workshop walking lane.',
    ruleOptions: [
      { id: 'r1', textEn: 'Clean oil spills immediately with absorbent material and place a wet-floor sign.', isCorrect: true },
      { id: 'r2', textEn: 'Leave the oil until next Friday afternoon.', isCorrect: false },
      { id: 'r3', textEn: 'Wash diesel oil straight down with cold water only.', isCorrect: false },
    ],
    explanation: {
      uz: 'Poldagi moy sirpanib yiqilishga olib keladi; darhol absorbent sepib tozalang.',
      en: 'Absorb and clean oil spills right away to prevent workshop falls.',
      ru: 'Немедленно удалите разлив масла сорбентом во избежание падений в боксе.',
    },
  },
];
