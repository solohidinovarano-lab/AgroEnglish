import { VIDEO_CATALOG } from '@/src/data/videoCatalog';
import type { Lesson } from '@/src/types';

export const LESSONS_UNIT_7_8: Lesson[] = [
  {
    id: 'lesson-7-1',
    unitId: 'unit-7',
    order: 1,
    level: 'B1',
    title: {
      uz: '7.1 Yerga ishlov berish, chuqur yumshatish va ekish',
      en: '7.1 Soil Tillage, Seedbed Prep & Precision Sowing',
      ru: '7.1 Обработка почвы, предпосевная подготовка и сев',
    },
    objectives: [
      {
        uz: 'Shudgorlash, chuqur yumshatish, boronalash va ekish jarayonlarini farqlash',
        en: 'Contrast primary ploughing, subsoiling, harrowing, mulching, and sowing',
        ru: 'Различать вспашку, глубокорыхление, боронование, мульчирование и посев',
      },
      {
        uz: 'Ekish chuqurligi, qator oraligʻi va ekish meʼyorini ingliz tilida sozlash',
        en: 'Discuss planting depth, row spacing, seeding rate, and soil compaction',
        ru: 'Обсуждать глубину заделки, междурядья, норму высева и уплотнение почвы',
      },
      {
        uz: 'Present Simple Passive (is ploughed, are calibrated) ni texnik matnda qoʻllash',
        en: 'Describe seasonal field stages using Present Simple Passive',
        ru: 'Описывать этапы полевых работ в Present Simple Passive',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-7-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-7-1']?.videoId,
      captionsEn:
        'First, compacted layers are broken by a subsoiler. Next, soil is leveled into a fine seedbed and seeds are placed at uniform depth.',
      transcriptEn:
        'Successful harvests start with careful soil preparation. After autumn harvest, compacted hardpan layers are broken by deep subsoiling so winter rain soaks down cleanly. In spring, a disc harrow prepares a fine, level seedbed without drying out topsoil. Then, the precision seeder is calibrated for the exact seeding rate per hectare and row spacing. Furrow openers cut narrow trenches, seeds are dropped evenly, and rear press wheels firm soil gently to boost uniform germination.',
      transcriptTranslation: {
        uz: 'Moʻl hosil tuproqni toʻgʻri tayyorlashdan boshlanadi. Kuzgi oʻrimdan keyin zich qatlamlar chuqur yumshatkich bilan buziladi. Bahorda diskli borona namlikni yoʻqotmasdan tekis ekish qatlamini hosil qiladi. Keyin seyalka ekish meʼyori va qator oraligʻiga kalibrlanadi hamda zichlovchi gʻildirak urugʻ ustini bosadi.',
        en: 'Follow subsoiling, seedbed harrowing, seeder calibration, and press-wheel planting.',
        ru: 'Урожай закладывается при обработке почвы: осенью плужную подошву разрушают глубокорыхлителем, весной бороной готовят ровное семенное ложе, затем калибруют сеялку на норму высева и заделывают семена.',
      },
      chapters: [
        { t: 0, label: { uz: 'Shudgorlash va yumshatish', en: 'Tillage & Subsoiling', ru: 'Вспашка и чизель' } },
        { t: 65, label: { uz: 'Ekish qatlami', en: 'Seedbed & Compaction', ru: 'Семенное ложе' } },
        { t: 130, label: { uz: 'Seyalkani kalibrlash', en: 'Seeding Rate & Depth', ru: 'Калибровка сеялки' } },
      ],
    },
    sections: [
      {
        id: 'sec-7-1-a',
        type: 'text',
        title: { uz: 'Tuproq zichlanishini kamaytirish', en: 'Protecting Soil Structure', ru: 'Защита структуры почвы' },
        bodyEn:
          'Heavy tractors driven across wet clay create soil compaction that blocks plant roots. Farms reduce compaction by fitting wide low-pressure radial tires or rubber tracks and keeping tractors on controlled traffic lanes.',
        explanation: {
          uz: 'Nam tuproqqa ogʻir gʻildirak bosimini pasaytirish uchun shina bosimi va doimiy izlardan foydalaniladi.',
          en: 'Lower field tire pressure and rubber tracks preserve root-zone porosity.',
          ru: 'Сниженное давление в шинах и гусеницы сохраняют структуру почвы.',
        },
      },
    ],
    keyTermIds: ['v_ploughing', 'v_subsoiling', 'v_compaction', 'v_seedbed', 'v_sowing', 'v_furrow', 'v_row_spacing', 'v_seeding_rate', 'v_germination', 'v_mulch', 'v_stubble'],
    grammarFocus: {
      title: {
        uz: 'Present Simple Passive (am / is / are + V3): Texnologik jarayonlar',
        en: 'Present Simple Passive (is/are + past participle) for Farm Processes',
        ru: 'Страдательный залог (Present Simple Passive) для агротехнологий',
      },
      explanation: {
        uz: 'Dalada nima qilinishini jarayon sifatida bayon qilishda "is/are + V3" qoʻllanadi: "Seeds are planted at a depth of 4 cm." "Soil clods are broken by a harrow."',
        en: 'Use passive voice when the crop, soil, or machine operation is the main focus.',
        ru: 'Используйте пассивный залог, когда в фокусе почва, семена или технологическая операция.',
      },
      examples: [
        'Compacted soil is loosened by a deep subsoiler.',
        'Wheat seeds are placed evenly by the metering unit.',
        'Moisture is kept in the furrow by the rear press wheel.',
      ],
    },
    quizId: 'quiz-7-1',
    taskIds: ['task-listen-7-1', 'task-read-7-1'],
    innovationTaskId: 'innov-u7-debate',
    gameIds: ['game-sentence-builder', 'game-part-builder'],
    professionalNote: {
      uz: 'Har bir yangi urugʻ partiyasi uchun ekishdan oldin gʻildirak aylantirib ekish meʼyorini qayta tekshirish shart.',
      en: 'Always run a stationary calibration check when switching seed batches.',
      ru: 'При смене партии семян обязательно проводите повторную калибровку нормы высева.',
    },
  },
  {
    id: 'lesson-7-2',
    unitId: 'unit-7',
    order: 2,
    level: 'B1',
    title: {
      uz: '7.2 Ekin purkash, sugʻorish nasoslari va lazer tekislash',
      en: '7.2 Crop Spraying, Irrigation Pumps & Laser Leveling',
      ru: '7.2 Опрыскивание, насосные станции и лазерная планировка',
    },
    objectives: [
      {
        uz: 'Purkagich forsunkasi, shamol cheklovi va tomchilatib sugʻorishni tushuntirish',
        en: 'Explain spray nozzles, wind-drift limits, drip lines, and pivot sprinklers',
        ru: 'Объяснять подбор форсунок, контроль сноса ветром, капельный и дождевальный полив',
      },
      {
        uz: 'Lazerli tekislash va namlik datchiklari qanday suv tejashini taʼriflash',
        en: 'Describe how laser land leveling and soil moisture sensors conserve water',
        ru: 'Описывать экономию воды за счёт лазерной планировки и датчиков влажности',
      },
      {
        uz: 'Harorat, shamol va oqim tezligi raqamlarini texnik tilda taqqoslash',
        en: 'Compare application rates (L/ha) and wind limits accurately',
        ru: 'Сравнивать нормы расхода (л/га) и допустимую скорость ветра',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-7-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-7-2']?.videoId,
      captionsEn:
        'Check wind speed before spraying, pick drift-reducing nozzles, and conserve water with laser land leveling and drip irrigation pumps.',
      transcriptEn:
        'Water and crop protection chemicals are expensive, so precision matters. Before spraying wheat or cotton, always check wind speed on the field weather station—avoid spraying if wind exceeds five meters per second, and select flat-fan drift-reducing nozzles. Meanwhile, in irrigated regions, laser land leveling smooths field slopes first so water spreads evenly. Combined with clean irrigation pump screens and underground drip lines, farms raise crop yields while saving up to twenty-five percent of water.',
      transcriptTranslation: {
        uz: 'Suv va himoya vositalari qimmat resurslardir. Purkashdan oldin shamol tezligini tekshiring — 5 m/s dan oshsa toʻxtating va uchib ketishni kamaytiradigan forsunkalarni tanlang. Sugʻoriladigan maydonlarda esa lazerli tekislash va tomchilatib sugʻorish nasoslari suvni 25% gacha tejaydi.',
        en: 'Optimize sprayer nozzle setup, wind limits, laser land leveling, and drip irrigation.',
        ru: 'Перед опрыскиванием проверьте ветер (не выше 5 м/с) и подберите антисносные форсунки. В орошаемом земледелии лазерная планировка и капельный полив экономят до 25% воды.',
      },
      chapters: [
        { t: 0, label: { uz: 'Purkash va forsunka', en: 'Spraying & Nozzles', ru: 'Форсунки и снос' } },
        { t: 60, label: { uz: 'Lazerli tekislash', en: 'Laser Land Leveling', ru: 'Лазерная планировка' } },
        { t: 125, label: { uz: 'Nasos va tomchilatish', en: 'Pumps & Drip Lines', ru: 'Насосы и капельный полив' } },
      ],
    },
    sections: [
      {
        id: 'sec-7-2-a',
        type: 'dialogue',
        title: { uz: 'Agronom va operator kelishuvi', en: 'Pre-Spray Field Briefing', ru: 'Инструктаж перед опрыскиванием' },
        bodyEn:
          'Agronomist: "What is our sprayer application rate today, and how strong is the wind?"\nOperator: "I calibrated the boom for two hundred liters per hectare. Right now the wind meter shows three meters per second, so conditions are safe."',
        explanation: {
          uz: 'Purkash normasi (liters per hectare) va shamol meʼyorini ingliz tilida ravon ayting.',
          en: 'State rates cleanly with "per hectare" and "meters per second".',
          ru: 'Запомните точные формулировки норм: "liters per hectare" и "meters per second".',
        },
      },
    ],
    keyTermIds: ['v_spraying', 'v_nozzle', 'v_pesticide', 'v_fertilizing', 'v_irrigation', 'v_sprinkler', 'v_pump_station', 'v_leveling', 'v_flow_rate', 'v_weeding'],
    grammarFocus: {
      title: {
        uz: 'Cheklov bogʻlovchilari (unless, provided that, until, once)',
        en: 'Operational Conditionals (unless, once, as soon as, before)',
        ru: 'Условные и временные союзы (unless, once, as soon as)',
      },
      explanation: {
        uz: '"unless" = "agar ...masa" (Do not spray unless wind is below 5 m/s). "once" = "...gach / boʻlishi bilanoq" (Once soil moisture drops, the pump starts).',
        en: 'Use "unless" for safety thresholds and "once / as soon as" for automated field triggers.',
        ru: 'Unless означает «если не», а once — «как только / после того как».',
      },
      examples: [
        'Do not start spraying unless wind speed stays below 5 m/s.',
        'Once laser leveling finishes, irrigation water spreads evenly.',
        'Shut the sprayer booms off as soon as you reach the headland.',
      ],
    },
    quizId: 'quiz-7-2',
    taskIds: ['task-speak-7-2', 'task-listen-7-2'],
    innovationTaskId: 'innov-u7-debate',
    gameIds: ['game-harvest-race', 'game-word-rocket'],
    professionalNote: {
      uz: 'Oʻzbekiston sharoitida lazerli tekislash va tomchilatib sugʻorish suv tanqisligini kamaytirishda eng samarali muhandislik usulidir.',
      en: 'Laser leveling plus drip pumps drastically cut water loss in arid cotton and wheat regions.',
      ru: 'Сочетание лазерной планировки и капельного полива даёт максимальную экономию воды в засушливом климате.',
    },
  },
  {
    id: 'lesson-7-3',
    unitId: 'unit-7',
    order: 3,
    level: 'B1',
    title: {
      uz: '7.3 Hosil yigʻimi, don quritish va elevator saqlash',
      en: '7.3 Harvesting, Moisture Control & Silo Storage',
      ru: '7.3 Уборка, сушка зерна и хранение на элеваторе',
    },
    objectives: [
      {
        uz: 'Don namligi, tozalash, quritish va silos shamollatish (aeratsiya) jarayonini aytish',
        en: 'Describe moisture measurement, grain cleaning, drying, and silo aeration',
        ru: 'Описывать контроль влажности, очистку, сушку и аэрацию зерна в силосах',
      },
      {
        uz: 'Kombayn yoʻqotishlarini kamaytirish va xavfsiz don saqlash choralarini muhokama qilish',
        en: 'Discuss reducing combine grain loss and safe grain conveyor operation',
        ru: 'Обсуждать снижение потерь за комбайном и безопасность на элеваторе',
      },
      {
        uz: '7-boʻlim loyihasini (Harvest & Storage Plan) yakunlash',
        en: 'Complete Unit 7 Project: Seasonal Crop Operation Plan',
        ru: 'Выполнить проект Раздела 7: План уборочных работ и хранения',
      },
    ],
    estimatedMinutes: 18,
    video: {
      provider: VIDEO_CATALOG['lesson-7-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-7-3']?.videoId,
      captionsEn:
        'Clean wheat goes from the combine unloading auger into cleaners, dryers, and aerated steel silos kept below 14% moisture.',
      transcriptEn:
        'Harvest work does not stop when the combine empties its grain tank. First, trailers bring wheat to the farm elevator where a moisture meter tests the sample. If grain moisture exceeds fourteen percent, it passes through a grain dryer before entering tall steel silos. Next, air-screen cleaners remove straw chaff and weed seeds. Finally, silo aeration fans circulate cool night air through stored grain to prevent heat buildup and mold while workers keep clear of moving grain conveyors.',
      transcriptTranslation: {
        uz: 'Ish kombayn bunkerini boʻshatish bilan tugamaydi. Don elevatorga keltirilgach, namlik oʻlchagich bilan tekshiriladi. Agar bugʻdoy namligi 14 foizdan oshsa, u don quritgichdan oʻtkaziladi. Havo-elakli tozalagich qipiq va begona oʻt urugʻlarini ajratadi, silos shamollatgichlari esa tunda salqin havo haydab donni buzilishdan asraydi.',
        en: 'Track post-harvest grain testing, drying, cleaning, conveyor safety, and silo aeration.',
        ru: 'После выгрузки из комбайна зерно проверяют влагомером. При влажности выше 14% его направляют в зерносушилку, затем на очистку от половы и в металлический силос с ночной аэрацией.',
      },
      chapters: [
        { t: 0, label: { uz: 'Namlik va quritish', en: 'Moisture & Drying', ru: 'Влажность и сушка' } },
        { t: 60, label: { uz: 'Tozalash va konveyer', en: 'Cleaning & Conveyors', ru: 'Очистка и транспортёр' } },
        { t: 125, label: { uz: 'Silos aeratsiyasi', en: 'Silo Aeration', ru: 'Аэрация силоса' } },
      ],
    },
    sections: [
      {
        id: 'sec-7-3-a',
        type: 'safety',
        title: { uz: 'Elevator va konveyer xavfsizligi', en: 'Silo & Auger Safety Warning', ru: 'Безопасность у шнеков и силосов' },
        bodyEn:
          'Never step over a running grain auger or belt conveyor, and never enter a grain silo alone while unloading augers run underneath—bridged grain can collapse suddenly.',
        explanation: {
          uz: 'Don silosi ichiga tushish yoki ishlayotgan konveyer ustidan oʻtish hayot uchun oʻta xavflidir.',
          en: 'Grain entrapment is a fatal silo hazard; always follow LOTO before bin entry.',
          ru: 'Работа внутри силоса при включённом шнеке смертельно опасна.',
        },
      },
    ],
    keyTermIds: ['v_harvesting', 'v_yield', 'v_moisture', 'v_drying', 'v_cleaning', 'v_aerating', 'v_silo', 'v_conveyor', 'v_grain', 'v_wheat', 'v_straw'],
    grammarFocus: {
      title: {
        uz: 'Nisbiy olmoshlar (which / that / where) murakkab texnik gaplarda',
        en: 'Relative Clauses (which, that, where) for Technical Definitions',
        ru: 'Определительные придаточные (which, that, where) в терминах',
      },
      explanation: {
        uz: 'Mashina yoki inshootga taʼrif berishda narsa uchun "which / that", joy uchun esa "where" ishlatiladi.',
        en: 'Use "which" or "that" to define equipment and "where" to describe locations like silos or workshops.',
        ru: 'Используйте which/that для описания машин и приборов, а where — для помещений и узлов.',
      },
      examples: [
        'A grain silo is a tall metal tower where dry wheat is stored.',
        'Use a moisture meter that measures grain water content in seconds.',
        'Silo aeration is a process which keeps stored grain cool.',
      ],
    },
    quizId: 'quiz-7-3',
    taskIds: ['task-write-7-3', 'task-read-7-3'],
    innovationTaskId: 'innov-u7-debate',
    gameIds: ['game-crossword', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-7',
      title: {
        uz: '7-boʻlim loyihasi: Mavsumiy dala va saqlash rejasi',
        en: 'Unit 7 Project: Crop Machinery & Storage Workflow',
        ru: 'Проект раздела 7: Технологическая карта от сева до силоса',
      },
      description: {
        uz: 'Bugʻdoy, paxta yoki makkajoʻxori uchun 4 bosqichli mexanizatsiya va saqlash rejasini Passive Voice va which/where bilan yozing.',
        en: 'Outline a 4-stage mechanization workflow from tillage to silo storage.',
        ru: 'Опишите 4 этапа механизации выбранной культуры от обработки почвы до хранения.',
      },
      stepsEn: [
        'Cover Tillage, Sowing, Spraying/Irrigation, and Harvest/Storage.',
        'Use at least 3 Present Simple Passive sentences ("is/are + V3").',
        'Include 1 relative clause ("which/that/where") and 1 numeric threshold (depth, wind, or moisture %).',
      ],
      templateEn:
        'Crop Workflow Plan (...):\n1. Tillage: First, the soil is ...\n2. Sowing: ...\n3. Care & Irrigation: Unless ..., ...\n4. Harvest & Storage: Harvested grain is moved to a silo where ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: '14% dan yuqori namlikdagi bugʻdoy yopiq silosda tez qizib, mogʻorlash va unib ketish xavfini keltirib chiqaradi.',
      en: 'Storing wheat above 14% moisture causes rapid heating and spoilage.',
      ru: 'Хранение пшеницы при влажности выше 14% вызывает самосогревание и порчу зерна.',
    },
  },
  // UNIT 8
  {
    id: 'lesson-8-1',
    unitId: 'unit-8',
    order: 1,
    level: 'B1',
    title: {
      uz: '8.1 Aniq dehqonchilik: GPS avtopilot, RTK va ISOBUS',
      en: '8.1 Precision Ag: GPS Auto-Steer, RTK & ISOBUS',
      ru: '8.1 Точное земледелие: GPS-автопилот, RTK и ISOBUS',
    },
    objectives: [
      {
        uz: 'GPS yoʻnaltirish, RTK stansiyasi, seksiya boshqaruvi va ISOBUS vazifalarini aytish',
        en: 'Explain GPS auto-steer, RTK accuracy, section control, and ISOBUS terminals',
        ru: 'Объяснять GPS-навигацию, точность RTK, посекционное отключение и ISOBUS',
      },
      {
        uz: 'Yoqilgʻi, urugʻ va oʻgʻit tejashni raqamli dalillar bilan asoslash',
        en: 'Quantify fuel, seed, and overlap savings from variable-rate maps',
        ru: 'Обосновывать экономию топлива, семян и удобрений с картами-заданиями',
      },
      {
        uz: 'Future forms (will reduce, is going to save) bilan texnologik natijani aytish',
        en: 'Predict farm efficiency gains with "will" and "going to"',
        ru: 'Прогнозировать эффективность технологий с помощью will и going to',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-8-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-8-1']?.videoId,
      captionsEn:
        'RTK base stations give tractor auto-steer 2-centimeter accuracy while ISOBUS terminals automate section shutoff and variable-rate application.',
      transcriptEn:
        'Precision agriculture uses data and satellite signals so machines waste almost nothing. Standard GPS guidance cuts overlap, while an RTK base station improves steering accuracy down to two centimeters. Inside the cab, a universal ISOBUS terminal connects different implement brands with one screen. As the sprayer or electric-drive seeder reaches an already-treated headland, automatic section control shuts off individual nozzles instantly. Using field prescription maps, variable-rate spreaders apply nutrients exactly where crops need them.',
      transcriptTranslation: {
        uz: 'Aniq dehqonchilik sunʼiy yoʻldosh va sensorlar yordamida isrofni keskin kamaytiradi. RTK tayanch stansiyasi avtopilot aniqligini 2 santimetrgacha oshiradi. Kabinadagi yagona ISOBUS terminali turli brend qurollarini boshqaradi, avtomatik seksiya oʻchirish esa burilish joylarida ortiqcha purkashni toʻxtatadi.',
        en: 'Connect RTK guidance, ISOBUS displays, section control, and variable-rate mapping.',
        ru: 'Точное земледелие исключает перерасход: базовая станция RTK даёт точность 2 см, терминал ISOBUS объединяет разные орудия, а посекционное отключение мгновенно отключает форсунки на перекрытиях.',
      },
      chapters: [
        { t: 0, label: { uz: 'GPS va RTK aniqligi', en: 'GPS & RTK Guidance', ru: 'GPS и точность RTK' } },
        { t: 65, label: { uz: 'ISOBUS va seksiyalar', en: 'ISOBUS & Section Shutoff', ru: 'ISOBUS и секции' } },
        { t: 130, label: { uz: 'Topshiriq xaritalari', en: 'Variable-Rate Maps', ru: 'Карты-задания' } },
      ],
    },
    sections: [
      {
        id: 'sec-8-1-a',
        type: 'table',
        title: { uz: 'Aniq dehqonchilik tizimlari', en: 'Smart Tractor Stack', ru: 'Стек точного земледелия' },
        bodyEn:
          'RTK Base Station -> ±2 cm guidance accuracy | ISOBUS Terminal -> one universal cab screen | Section Control -> prevents double spraying/seeding | Variable-Rate Map -> adjusts fertilizer by soil zone | Yield Monitor -> records tons/ha live.',
        explanation: {
          uz: 'Besh asosiy aqlli tizimning har birini qanday muammoni hal qilishi bilan bogʻlab oʻrganing.',
          en: 'Match each precision technology to the waste problem it eliminates.',
          ru: 'Свяжите каждую систему точного земледелия с решаемой задачей.',
        },
      },
    ],
    keyTermIds: ['v_precision_ag', 'v_gps', 'v_autosteer', 'v_rtk', 'v_isobus', 'v_section_control', 'v_variable_rate', 'v_app_map', 'v_yield_monitor', 'v_electric_drive', 'v_efficiency'],
    grammarFocus: {
      title: {
        uz: 'Kelajak bashoratlari va qiyos (will save / is going to cut / allows operators to)',
        en: 'Expressing Outcomes & Enablement (will reduce, allows + object + to)',
        ru: 'Выражение прогнозов и возможностей (will reduce, allow + to)',
      },
      explanation: {
        uz: '"allow / enable / help + obyekt + to + feʼl" muhandislik afzalliklarini bayon qilishda juda tabiiy eshitiladi: "Auto-steer allows operators to work cleanly at night."',
        en: 'Use "allows / helps + someone + to + verb" alongside "will" to explain how smart tech improves operator performance.',
        ru: 'Конструкция "allow/help + объект + to + глагол" отлично описывает преимущества умных технологий.',
      },
      examples: [
        'RTK guidance allows tractor drivers to plant straight rows at two-centimeter accuracy.',
        'Automatic section control will reduce chemical spray overlap by up to ten percent.',
        'ISOBUS compatibility enables farms to connect different implement brands easily.',
      ],
    },
    quizId: 'quiz-8-1',
    taskIds: ['task-listen-8-1', 'task-read-8-1'],
    innovationTaskId: 'innov-u8-pitch',
    gameIds: ['game-word-rocket', 'game-machine-match'],
    professionalNote: {
      uz: 'Oʻzbekistonning katta paxta va gʻalla dalalarida RTK avtopilot qator oraligʻi kultivatsiyasini sezilarli darajada tezlashtiradi.',
      en: 'RTK A-B lines stored during planting make later mechanical inter-row weeding effortless.',
      ru: 'Линии A-B от RTK, сохранённые при посеве, упрощают последующую междурядную культивацию.',
    },
  },
  {
    id: 'lesson-8-2',
    unitId: 'unit-8',
    order: 2,
    level: 'B1',
    title: {
      uz: '8.2 Agrodronlar, telemetriya va avtonom robotlar',
      en: '8.2 Drones, Sensors, Telemetry & Autonomous Fleets',
      ru: '8.2 Агродроны, датчики, телеметрия и автономная техника',
    },
    objectives: [
      {
        uz: 'Multispektral kamera, NDVI xaritasi, LiDAR va dala meteo-stansiyasini tushuntirish',
        en: 'Explain agricultural drones, NDVI crop maps, LiDAR, and weather stations',
        ru: 'Объяснять агродроны, карты NDVI, лидар и полевые метеостанции',
      },
      {
        uz: 'Telemetriya va quyosh panelli aqlli sugʻorish klapanlarining foydasini aytish',
        en: 'Describe how fleet telemetry and solar smart valves automate daily farm decisions',
        ru: 'Описывать работу телеметрии парка и автоматических солнечных клапанов',
      },
      {
        uz: '2-shartli gap (If farms adopted..., they would...) bilan innovatsion gʻoyalar berish',
        en: 'Discuss hypothetical engineering solutions using Second Conditional',
        ru: 'Обсуждать инновационные сценарии в Second Conditional',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-8-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-8-2']?.videoId,
      captionsEn:
        'Agricultural drones capture NDVI health maps while telemetry modules send engine alerts and solar-powered soil sensors automate irrigation valves.',
      transcriptEn:
        'Smart machinery communicates continuously across the modern farm. Overhead, agricultural drones carry multispectral cameras to calculate NDVI vegetation maps, spotting dry zones weeks before human eyes notice wilting. On the ground, solar-powered weather stations and moisture sensors control automated irrigation valves automatically. Inside tractors and orchards, LiDAR scanners let autonomous vehicles detect trees and obstacles safely, while onboard telemetry sends live fuel logs and engine temperature alerts directly to the fleet engineer’s tablet.',
      transcriptTranslation: {
        uz: 'Aqlli texnika zamonaviy xoʻjalikda doimiy muloqotda ishlaydi. Agrodronlar multispektral kamera orqali NDVI xaritasini tuzib, qurgʻoqchil joylarni erta aniqlaydi. Quyosh panelli meteo-stansiyalar va datchiklar sugʻorish klapanlarini boshqaradi. LiDAR skanerlari avtonom mashinalarga toʻsiqlarni chetlab oʻtishga yordam beradi, telemetriya esa muhandis planshetiga nosozlik kodlarini uzatadi.',
        en: 'Combine drone NDVI mapping, solar smart valves, LiDAR robotics, and live telemetry.',
        ru: 'Дроны с мультиспектральными камерами строят карты NDVI, солнечные датчики управляют клапанами полива, лидары помогают автономным тракторам обходить препятствия, а телеметрия передаёт коды ошибок инженеру.',
      },
      chapters: [
        { t: 0, label: { uz: 'Dron va NDVI', en: 'Drones & NDVI Maps', ru: 'Дроны и NDVI' } },
        { t: 60, label: { uz: 'Quyoshli datchiklar', en: 'Solar Valves & Sensors', ru: 'Солнечные датчики' } },
        { t: 120, label: { uz: 'Telemetriya va LiDAR', en: 'Telemetry & LiDAR', ru: 'Телеметрия и лидар' } },
      ],
    },
    sections: [
      {
        id: 'sec-8-2-a',
        type: 'text',
        title: { uz: 'Innovatsion fikrlash: 2-shartli gap bilan loyihalash', en: 'Designing with "What If?" Scenarios', ru: 'Проектирование через «Что если?»' },
        bodyEn:
          'Engineers often test ideas mentally before building prototypes: "If a farm connected solar moisture sensors to its irrigation pump, workers would save four hours of driving every day."',
        explanation: {
          uz: 'Tasavvuriy muhandislik yechimlarini muhokama qilishda Second Conditional juda foydali.',
          en: 'Second Conditional frames cost-benefit hypotheses for new prototypes.',
          ru: 'Second Conditional помогает формулировать гипотезы о пользе прототипов.',
        },
      },
    ],
    keyTermIds: ['v_drone', 'v_camera_sensor', 'v_ndvi', 'v_sensor', 'v_telemetry', 'v_autonomous', 'v_lidar', 'v_solar_panel', 'v_weather_station', 'v_smart_valve', 'v_data_log', 'v_automation'],
    grammarFocus: {
      title: {
        uz: '2-shartli gap (Second Conditional): If + Past Simple, would + verb',
        en: 'Second Conditional (If + Past, would + verb) for Innovation Ideas',
        ru: 'Условные предложения 2-го типа для инновационных идей',
      },
      explanation: {
        uz: 'Hali joriy qilinmagan yangi loyiha yoki prototipning natijasini tasvirlash uchun "If + oʻtgan zamon, would + feʼl" qoʻllanadi.',
        en: 'Use Second Conditional to pitch future prototypes or "What If" engineering upgrades.',
        ru: 'Используйте Second Conditional для описания эффекта от ещё не внедрённых улучшений.',
      },
      examples: [
        'If every pump had a soil sensor, farms would waste far less water.',
        'If our cooperative bought an NDVI drone, agronomists would spot stress earlier.',
        'What would happen if an autonomous tractor detected an obstacle? It would brake safely.',
      ],
    },
    quizId: 'quiz-8-2',
    taskIds: ['task-speak-8-2', 'task-listen-8-2'],
    innovationTaskId: 'innov-u8-pitch',
    gameIds: ['game-fix-tractor', 'game-sentence-builder'],
    professionalNote: {
      uz: 'Oʻzbekistonda dronlar suv botqoqlangan yoki sholi dalalarida traktor iz qoldirmasdan purkash uchun keng qoʻllanmoqda.',
      en: 'Spraying drones are especially valuable over muddy fields where wheel tractors would sink.',
      ru: 'Агродроны особенно эффективны на переувлажнённых полях, где трактор оставляет колею.',
    },
  },
  {
    id: 'lesson-8-3',
    unitId: 'unit-8',
    order: 3,
    level: 'B1',
    title: {
      uz: '8.3 Ehtiyot qismlar buyurtmasi, karyera va AgroTex startap taqdimoti',
      en: '8.3 Ordering Spare Parts, Engineering Careers & Pitching',
      ru: '8.3 Заказ запчастей, карьера инженера и стартап-питч',
    },
    objectives: [
      {
        uz: 'Artikul (part number), narx taklifi (quote), hisob-faktura va kafolat atamalarini ishlatish',
        en: 'Handle parts suppliers, part numbers, price quotes, invoices, and delivery times',
        ru: 'Общаться с поставщиками: артикул, коммерческое предложение, счёт и сроки',
      },
      {
        uz: 'Ehtiyot qismga rasmiy xat yozish va 5 slaydli startap taqdimotini tuzish',
        en: 'Write a spare-parts order email and structure a 5-slide innovation pitch',
        ru: 'Писать письмо на заказ запчастей и готовить 5-слайдовый стартап-питч',
      },
      {
        uz: '8-boʻlim yakuniy loyihasini (AgroTech Startup Pitch) himoya qilish',
        en: 'Complete Capstone Project: 5-Slide AgroTech Pitch Deck',
        ru: 'Выполнить выпускной проект: 5-слайдовый питч AgroTech',
      },
    ],
    estimatedMinutes: 20,
    video: {
      provider: VIDEO_CATALOG['lesson-8-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-8-3']?.videoId,
      captionsEn:
        'Ordering parts cleanly requires exact serial numbers and part numbers. Presenting an AgroTech idea takes 5 clear slides: Problem, Solution, Mechanism, Value, Pilot.',
      transcriptEn:
        'In our final lesson, we connect mechanical engineering with real-world business and careers. When ordering a spare hydraulic pump from an international dealer, always write three key items: the tractor serial number, the exact catalog part number, and your required delivery date—then request a written price quote and confirm whether items are in stock. Finally, whether you apply for an engineering interview or pitch a new sensor prototype, use clear five-part structure: Problem, Solution, How It Works, Benefits, and Call to Action.',
      transcriptTranslation: {
        uz: 'Yakuniy darsda muhandislikni biznes va karyera bilan bogʻlaymiz. Xalqaro dilerdan ehtiyot qism buyurtma qilishda doimo uchta maʼlumotni yozing: traktor seriya raqami, katalog artkuli (part number) va yetkazib berish muddati, soʻng narx taklifi (quote) va omborda mavjudligini soʻrang. Startap taqdimotida esa 5 bosqichli strukturadan foydalaning.',
        en: 'Master international spare-parts emails and the 5-slide AgroTech pitch framework.',
        ru: 'В финальном уроке объединяем инженерию и сервис: при заказе запчастей указывайте серийный номер, артикул и срок доставки, запрашивая прайс и наличие. Для презентации проекта используйте структуру из 5 слайдов.',
      },
      chapters: [
        { t: 0, label: { uz: 'Ehtiyot qismlar buyurtmasi', en: 'Parts Ordering & Quotes', ru: 'Заказ запчастей' } },
        { t: 65, label: { uz: 'Karyera va suhbat', en: 'CV & Tech Interviews', ru: 'Резюме и собеседование' } },
        { t: 130, label: { uz: '5 slaydli startap pitichi', en: '5-Slide Startup Pitch', ru: 'Питч из 5 слайдов' } },
      ],
    },
    sections: [
      {
        id: 'sec-8-3-a',
        type: 'example',
        title: { uz: 'Ehtiyot qism soʻrov xati namunasi', en: 'Spare Parts Inquiry Email Model', ru: 'Образец письма поставщику запчастей' },
        bodyEn:
          'Subject: Price Quote & Stock Check — Tractor T-110 Hydraulic Filter\nDear Parts Department,\nCould you please confirm if part number HF-4421 (serial #AT110-8942) is currently in stock? We need two units delivered by Friday. Please send a written price quote including shipping cost.\nBest regards, Madina Tursunova, Fleet Engineer',
        explanation: {
          uz: 'Rasmiy ish yozishmasida qisqa salomlashuv, aniq artikul va xushmuomala yakuniy imzo boʻlishi kerak.',
          en: 'Keep parts emails concise, polite, and specific with serial and part numbers.',
          ru: 'Деловое письмо должно быть кратким, вежливым и содержать точный артикул и серийный номер.',
        },
      },
    ],
    keyTermIds: ['v_supplier', 'v_order', 'v_part_number', 'v_invoice', 'v_quote', 'v_delivery', 'v_in_stock', 'v_serial_number', 'v_pitch', 'v_prototype', 'v_resume', 'v_interview'],
    grammarFocus: {
      title: {
        uz: 'Rasmiy biznes ingliz tili (Could you confirm whether...?, Please find attached...)',
        en: 'Polite Business Requests & Indirect Questions (Could you confirm if...?)',
        ru: 'Деловой стиль и косвенные вопросы (Could you confirm if...?)',
      },
      explanation: {
        uz: 'Rasmiy xatlarda toʻgʻridan-toʻgʻri "Is it in stock?" oʻrniga "Could you confirm if it is in stock?" (bilvosita savol: egadan keyin feʼl keladi) ishlatish professional koʻrinadi.',
        en: 'Use indirect questions ("Could you let us know when...?") in supplier emails and interview answers.',
        ru: 'В деловой переписке предпочтительны косвенные вопросы с прямым порядком слов.',
      },
      examples: [
        'Could you confirm whether part number HF-4421 is currently in stock?',
        'Please let us know how long express delivery will take.',
        'I would like to pitch a low-cost irrigation controller for small farms.',
      ],
    },
    quizId: 'quiz-8-3',
    taskIds: ['task-write-8-3', 'task-speak-8-3'],
    innovationTaskId: 'innov-u8-pitch',
    gameIds: ['game-crossword', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-8',
      title: {
        uz: '8-boʻlim yakuniy loyihasi: AgroTex Startap Taqdimoti',
        en: 'Unit 8 Capstone: 5-Slide AgroTech Innovation Pitch',
        ru: 'Выпускной проект: 5-слайдовый питч AgroTech',
      },
      description: {
        uz: 'Oʻzbekiston fermerlari uchun foydali texnik yechim boʻyicha 5 boʻlimli yakuniy loyiha matnini tayyorlang.',
        en: 'Deliver a structured 5-slide capstone pitch solving a real mechanization problem.',
        ru: 'Подготовьте выпускной 5-слайдовый проект для решения реальной задачи агроинженерии.',
      },
      stepsEn: [
        'Slide 1 (Problem) & Slide 2 (Solution): Define the local farm waste or breakdown.',
        'Slide 3 (How It Works): Name at least 4 technical components or sensors.',
        'Slide 4 (Benefits) & Slide 5 (Pilot): State estimated fuel/water/time savings and next step.',
      ],
      templateEn:
        'Slide 1 — Problem: Local farms lose ...\nSlide 2 — Solution: Our prototype ...\nSlide 3 — How It Works: It combines ... sensors/valves/parts to ...\nSlide 4 — Benefits: If farms adopt this, they will save ...\nSlide 5 — Pilot Call: Our team plans to test ... on ... hectares.',
      rubricId: 'rubric-innovation-core',
    },
    professionalNote: {
      uz: 'Oʻz texnik loyihangizni ingliz tilida 90 soniyada tushuntira olish xalqaro grantlar va zamonaviy agrosanoat kompaniyalarida katta ustunlik beradi.',
      en: 'Explaining a technical prototype clearly in 90 seconds of English opens doors to global engineering grants and dealerships.',
      ru: 'Умение презентовать техническую идею за 90 секунд на английском ценится в международных агросервисах и грантовых программах.',
    },
  },
];
