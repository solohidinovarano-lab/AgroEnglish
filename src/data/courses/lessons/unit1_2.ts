import { VIDEO_CATALOG } from '@/src/data/videoCatalog';
import type { Lesson } from '@/src/types';

export const LESSONS_UNIT_1_2: Lesson[] = [
  {
    id: 'lesson-1-1',
    unitId: 'unit-1',
    order: 1,
    level: 'A2',
    title: {
      uz: '1.1 Traktor va asosiy dala mashinalari bilan tanishish',
      en: '1.1 Meet the Farm Tractor & Core Implements',
      ru: '1.1 Сельскохозяйственный трактор и основные орудия',
    },
    objectives: [
      {
        uz: 'Traktorning asosiy tashqi qismlarini ingliz tilida nomlash',
        en: 'Identify external tractor parts (cab, hood, axle, hitch, rear tire)',
        ru: 'Называть основные наружные узлы трактора на английском',
      },
      {
        uz: 'Plug, borona, seyalka va purkagich vazifalarini Present Simpleda tushuntirish',
        en: 'Describe what a plough, harrow, seeder, and sprayer do using Present Simple',
        ru: 'Описывать назначение плуга, бороны, сеялки и опрыскивателя в Present Simple',
      },
      {
        uz: 'a / an artikllarini texnik otlar bilan toʻgʻri qoʻllash',
        en: 'Use "a" and "an" accurately before singular machinery nouns',
        ru: 'Правильно употреблять артикли a / an с техническими терминами',
      },
    ],
    estimatedMinutes: 15,
    video: {
      provider: VIDEO_CATALOG['lesson-1-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-1-1']?.videoId,
      captionsEn:
        'A utility farm tractor pulls implements across the field. Inside the cab, the operator controls steering and depth. At the rear, the three-point hitch holds a plough, seeder, or sprayer.',
      transcriptEn:
        'Welcome to Unit 1 of AgroLingo. Today we meet the farm tractor and its core implements. A utility tractor has a strong steel chassis, large rear drive tires for traction, and a protective ROPS operator cab. Under the green engine hood sits a diesel engine. At the back of the tractor, mechanics connect implements to the three-point hitch or tow trailers with the drawbar. For example, a plough turns soil before planting, a harrow breaks hard clods, and a precision seeder plants seeds in straight rows.',
      transcriptTranslation: {
        uz: 'AgroLingoning 1-boʻlimiga xush kelibsiz. Bugun biz traktor va uning asosiy osma qurollari bilan tanishamiz. Universal traktor mustahkam poʻlat shassi, yaxshi tortish uchun katta orqa yetakchi shinalar va ROPS himoyali operator kabinasiga ega. Kapot ostida dizel dvigateli joylashgan. Orqa qismda mexaniklar osma qurollarni uch nuqtali osmaga ulaydi yoki tortish brusi bilan tirkama tortadi. Masalan, plug ekishdan oldin tuproqni agʻdaradi, borona kesaklarni maydalaydi, aniq seyalka esa urugʻni tekis qatorlarga ekadi.',
        en: 'Welcome to Unit 1. Learn how tractors, cabs, tires, hitches, ploughs, harrows, and seeders work together.',
        ru: 'Добро пожаловать в раздел 1 AgroLingo. Сегодня мы знакомимся с трактором и основными орудиями. Универсальный трактор имеет прочную раму, крупные задние ведущие шины и защищённую кабину ROPS. Под капотом расположен дизельный двигатель. Сзади орудия крепятся на трёхточечную навеску, а прицепы — к тяговому брусу. Плуг переворачивает почву, борона разбивает комья, а сеялка укладывает семена ровными рядами.',
      },
      chapters: [
        { t: 0, label: { uz: 'Traktor tuzilishi', en: 'Tractor Overview', ru: 'Устройство трактора' } },
        { t: 60, label: { uz: 'Uch nuqtali osma', en: 'Hitch & Drawbar', ru: 'Навеска и тяговый брус' } },
        { t: 120, label: { uz: 'Osma qurollar', en: 'Core Implements', ru: 'Основные орудия' } },
      ],
    },
    sections: [
      {
        id: 'sec-1-1-a',
        type: 'diagram',
        title: { uz: 'Traktor qismlari sharhi', en: 'Core Tractor Anatomy', ru: 'Основные узлы трактора' },
        bodyEn:
          'Every farm tractor balances power, weight, and visibility. The operator cab (ROPS) protects the driver and holds steering and hydraulic levers. Large rear drive tires grip wet soil, while the front axle carries steering wheels. At the rear, the three-point hitch lifts mounted implements, and the drawbar tows heavy trailers.',
        explanation: {
          uz: 'Har bir traktor quvvat, ogʻirlik va koʻrinish muvozanatiga tayanadi. ROPS kabinasi haydovchini asraydi, katta orqa shinalar nam tuproqda tortish kuchini taʼminlaydi.',
          en: 'Learn the six primary external zones of a wheel tractor before inspecting implements.',
          ru: 'Изучите шесть основных наружных зон колёсного трактора перед работой с орудиями.',
        },
      },
      {
        id: 'sec-1-1-b',
        type: 'table',
        title: { uz: 'Asosiy qurollar jadvali', en: 'Tractor Implements & Functions', ru: 'Орудия и их функции' },
        bodyEn:
          'Plough -> turns over the top layer of soil | Disc Harrow -> breaks soil clods and levels the seedbed | Precision Seeder -> places seeds at an even depth | Boom Sprayer -> applies liquid nutrients or crop protection.',
        explanation: {
          uz: 'Har bir osma qurolning aniq dala vazifasini inglizcha feʼllar (turn, break, place, apply) bilan yodlang.',
          en: 'Pair each implement noun with its action verb in Present Simple.',
          ru: 'Запомните связку «орудие — глагол действия» в настоящем времени.',
        },
      },
      {
        id: 'sec-1-1-c',
        type: 'dialogue',
        title: { uz: 'Ustaxonadagi suhbat', en: 'Workshop Handover Dialogue', ru: 'Диалог в мастерской' },
        bodyEn:
          'Supervisor: "Good morning, Azizbek. Which tractor is ready for the south field?"\nOperator: "Tractor number four is ready. It has a clean cab and a five-furrow plough on the three-point hitch."\nSupervisor: "Great. Remember to lock the drawbar pin if you tow the seed trailer later."',
        explanation: {
          uz: 'Smenani topshirishda texnika holati va ulangan qurollar haqida qisqa javob berish namunasi.',
          en: 'Notice how "has" and Present Simple describe current equipment setup.',
          ru: 'Обратите внимание на использование has и Present Simple для описания комплектации.',
        },
      },
      {
        id: 'sec-1-1-d',
        type: 'tip',
        title: { uz: 'Muhandis maslahati', en: 'Field Readiness Tip', ru: 'Совет инженера' },
        bodyEn:
          'Walk around the tractor clockwise before starting work. Check tire inflation, wheel lug nuts, and hitch lock pins in two minutes.',
        explanation: {
          uz: 'Ish boshlashdan oldin traktor atrofini soat strelkasi boʻylab aylanib chiqing — shina bosimi va osma barmoqlarini tekshiring.',
          en: 'A 2-minute walk-around prevents field breakdowns.',
          ru: 'Двухминутный обход перед сменой предотвращает поломки в поле.',
        },
      },
    ],
    keyTermIds: ['v_tractor', 'v_plough', 'v_harrow', 'v_seeder', 'v_sprayer', 'v_trailer', 'v_cab', 'v_axle', 'v_tire', 'v_hitch', 'v_drawbar'],
    grammarFocus: {
      title: {
        uz: 'Present Simple (doimiy vazifalar) va a / an artikllari',
        en: 'Present Simple for Functions + Articles (a / an)',
        ru: 'Present Simple для функций машин и артикли a / an',
      },
      explanation: {
        uz: 'Mashina nimani bajarishini aytishda Present Simple ishlatiladi (birlik otda feʼlga -s/-es qoʻshiladi: A tractor pulls...). Undosh tovushdan oldin "a" (a plough, a hydraulic hose), unli tovushdan oldin "an" (an axle, an operator) qoʻyiladi.',
        en: 'Use Present Simple (+ -s/-es for singular subjects) to state machine functions. Use "a" before consonant sounds and "an" before vowel sounds.',
        ru: 'Используйте Present Simple (-s/-es в 3-м лице ед. ч.) для описания постоянных функций. Ставьте "a" перед согласным звуком и "an" перед гласным.',
      },
      examples: [
        'A tractor pulls a heavy plough across the field.',
        'An operator sits inside an air-conditioned cab.',
        'A disc harrow breaks clods and levels soil.',
      ],
    },
    quizId: 'quiz-1-1',
    taskIds: ['task-listen-1-1', 'task-speak-1-1'],
    innovationTaskId: 'innov-u1-scamper',
    gameIds: ['game-machine-match', 'game-part-builder'],
    professionalNote: {
      uz: 'Xalqaro kataloglarda "plough" (UK) va "plow" (US) ikkalasi ham uchraydi; AgroLingoʼda ikkala imlo ham tan olinadi.',
      en: 'Both "plough" (UK/ISO manuals) and "plow" (US catalogs) appear in machinery manuals.',
      ru: 'В каталогах встречаются оба написания: "plough" (британское) и "plow" (американское).',
    },
  },
  {
    id: 'lesson-1-2',
    unitId: 'unit-1',
    order: 2,
    level: 'A2',
    title: {
      uz: '1.2 Gʻalla kombayni, press-yigʻuvchi va yuklagichlar',
      en: '1.2 Combine Harvesters, Balers & Loaders',
      ru: '1.2 Зерноуборочные комбайны, пресс-подборщики и погрузчики',
    },
    objectives: [
      {
        uz: 'Kombaynning oʻrish, yanchish va tushirish qismlarini tushuntirish',
        en: 'Explain cutting header, pickup reel, threshing drum, grain tank, and auger flow',
        ru: 'Объяснять поток массы через жатку, мотовило, барабан, бункер и шнек',
      },
      {
        uz: 'Oʻroq mashinasi, press-yigʻuvchi va old yuklagich farqini aytish',
        en: 'Contrast mowers, balers, spreaders, and front loaders',
        ru: 'Различать косилки, пресс-подборщики, разбрасыватели и погрузчики',
      },
      {
        uz: 'Jarayon ketma-ketligini First, Then, Next, Finally bilan bogʻlash',
        en: 'Sequence machine steps with First, Then, Next, and Finally',
        ru: 'Выстраивать этапы работы словами First, Then, Next, Finally',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-1-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-1-2']?.videoId,
      captionsEn:
        'A combine harvester does three jobs in one pass: cutting, threshing, and cleaning. Grain moves into the tank and exits via the unloading auger.',
      transcriptEn:
        'Harvest season demands reliable machines. First, the combine harvester cuts standing wheat with its wide cutting header and rotating pickup reel. Next, crop stalks enter the threshing drum, which separates clean grain kernels from straw. Then, the grain rises into the grain tank on top of the machine. Finally, the unloading auger transfers the clean grain into a waiting trailer. Behind the combine, a rotary mower or round baler presses dry straw into tight bales, while a front loader stacks pallets back at the farmyard.',
      transcriptTranslation: {
        uz: 'Hosil mavsumida ishonchli texnika zarur. Avval kombayn keng oʻrish apparati (jatka) va motovilo yordamida bugʻdoyni oʻradi. Soʻngra yanchish barabani toza donni somondan ajratadi. Keyin don mashina tepasidagi don bunkeriga tushadi. Nihoyat, tushirish shnegi toza donni tirkamaga uzatadi. Kombayn ortidan press-yigʻuvchi quruq somonni zich toyalarga bogʻlaydi, old yuklagich esa xoʻjalik hovlisida tagliklarni taxlaydi.',
        en: 'Follow the four stages inside a combine harvester plus straw baling and yard loading.',
        ru: 'В уборочный сезон важна надёжная техника. Сначала жатка с мотовилом срезает пшеницу. Затем молотильный барабан отделяет зерно от соломы. Далее чистое зерно поступает в бункер, а выгрузной шнек перегружает его в прицеп. Следом пресс-подборщик прессует солому в тюки.',
      },
      chapters: [
        { t: 0, label: { uz: 'Kombayn oqimi', en: 'Inside the Combine', ru: 'Схема комбайна' } },
        { t: 65, label: { uz: 'Yanchish va shnek', en: 'Threshing & Unloading', ru: 'Обмолот и выгрузка' } },
        { t: 130, label: { uz: 'Baler va yuklagich', en: 'Balers & Front Loaders', ru: 'Прессы и погрузчики' } },
      ],
    },
    sections: [
      {
        id: 'sec-1-2-a',
        type: 'diagram',
        title: { uz: 'Kombayn ichidagi don yoʻli', en: 'Four Steps Inside a Combine Harvester', ru: 'Четыре этапа внутри комбайна' },
        bodyEn:
          '1) Cutting Header & Pickup Reel gather stalks -> 2) Threshing Drum separates grain -> 3) Grain Tank stores clean wheat -> 4) Unloading Auger pours grain into trailers.',
        explanation: {
          uz: 'Kombayn bir oʻtishda oʻradi, yanchadi, tozalaydi va yuklaydi. Har bir bosqich uchun aniq atamani yodlang.',
          en: 'Trace grain flow from the front cutter bar to the side unloading auger.',
          ru: 'Проследите путь зерна от режущего аппарата жатки до выгрузного шнека.',
        },
      },
      {
        id: 'sec-1-2-b',
        type: 'text',
        title: { uz: 'Yordamchi texnikalar', en: 'Forage & Yard Machinery', ru: 'Кормозаготовительная и складская техника' },
        bodyEn:
          'After grain or alfalfa is cut by a mower with sharp cutter blades, a round baler compresses the dry stalks into neat bales. At the storage barn, a tractor fitted with a hydraulic front loader lifts heavy bales and fertilizer bags safely.',
        explanation: {
          uz: 'Oʻroq mashinasi, press-yigʻuvchi va old yuklagich oʻrtasidagi ish taqsimotini oʻrganing.',
          en: 'Compare forage cutting, straw baling, and material handling.',
          ru: 'Сравните кошение кормов, прессование и погрузочные работы.',
        },
      },
      {
        id: 'sec-1-2-c',
        type: 'dialogue',
        title: { uz: 'Dala radiosi suhbati', en: 'Field Radio Check-In', ru: 'Радиосвязь на уборке' },
        bodyEn:
          'Combine Driver: "Grain tank is at ninety percent! Bring the trailer to the east headland."\nTrailer Driver: "Copy that. Keep the unloading auger folded out—I am driving alongside now."',
        explanation: {
          uz: 'Hosil yigʻimida ratsiya orqali qisqa va tushunarli muloqot qilish odati.',
          en: 'Clear, short radio phrases help drivers unload on the go safely.',
          ru: 'Короткие и точные фразы по рации обеспечивают безопасную выгрузку на ходу.',
        },
      },
    ],
    keyTermIds: ['v_combine_harvester', 'v_header', 'v_reel', 'v_threshing_drum', 'v_grain_tank', 'v_auger', 'v_baler', 'v_mower', 'v_loader', 'v_spreader', 'v_blade'],
    grammarFocus: {
      title: {
        uz: 'Ketma-ketlik bogʻlovchilari (First, Next, Then, Finally) va birlik/koʻplik otlar',
        en: 'Sequencers (First, Next, Then, Finally) + Plural Nouns',
        ru: 'Слова последовательности и множественное число существительных',
      },
      explanation: {
        uz: 'Jarayon bosqichlarini tushuntirishda First, Next, Then, Finally ishlatiladi. Koʻplikda koʻp otlarga -s (combines, blades) qoʻshiladi, "-ch/-sh/-s" tugaganlarga -es (hitches, chassis oʻzgarmas) qoʻshiladi.',
        en: 'Use First, Next, Then, Finally to explain machine sequences. Regular plurals take -s, while -ch/-sh/-x nouns take -es (hitches, clutches).',
        ru: 'Для описания этапов используйте First, Next, Then, Finally. Большинство терминов образуют множественное число с -s, а оканчивающиеся на -ch/-sh/-x — с -es.',
      },
      examples: [
        'First, the cutting header cuts the wheat stalks.',
        'Next, the threshing drum separates grain from chaff.',
        'Combine harvesters unload grain while tractors pull trailers.',
      ],
    },
    quizId: 'quiz-1-2',
    taskIds: ['task-read-1-2', 'task-speak-1-2'],
    innovationTaskId: 'innov-u1-scamper',
    gameIds: ['game-word-rocket', 'game-crossword'],
    professionalNote: {
      uz: 'Oʻtkir pichoqlar va toʻgʻri baraban oraligʻi don sinishini 3% gacha kamaytiradi.',
      en: 'Sharp header blades and proper drum clearance cut grain damage significantly.',
      ru: 'Острые ножи жатки и точный зазор барабана снижают травмирование зерна.',
    },
  },
  {
    id: 'lesson-1-3',
    unitId: 'unit-1',
    order: 3,
    level: 'A2',
    title: {
      uz: '1.3 Texnik oʻlchamlar, quvvat va mashina pasporti',
      en: '1.3 Dimensions, Power & Reading Machine Specs',
      ru: '1.3 Размеры, мощность и чтение спецификаций',
    },
    objectives: [
      {
        uz: 'Ot kuchi (HP), burovchi moment (Nm), hajm (L) va kenglikni ingliz tilida oʻqish',
        en: 'Read technical specs: horsepower, torque (Nm), liters, hectares, and meters',
        ru: 'Читать характеристики: мощность (л. с.), момент (Н·м), объём и ширину захвата',
      },
      {
        uz: 'Oʻlcham va ogʻirlik savollarini (How wide / heavy / fast?) tuzish',
        en: 'Ask specification questions with How wide, How heavy, and How much capacity',
        ru: 'Задавать вопросы о габаритах и массе (How wide, How heavy, How much)',
      },
      {
        uz: '1-boʻlim loyihasini (Machine Spec Sheet) tayyorlash',
        en: 'Complete Unit 1 Project: Write a bilingual Machine Spec Card',
        ru: 'Выполнить проект Раздела 1: Карточка характеристик машины',
      },
    ],
    estimatedMinutes: 18,
    video: {
      provider: VIDEO_CATALOG['lesson-1-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-1-3']?.videoId,
      captionsEn:
        'Reading a tractor specification sheet correctly helps you match each implement to the right engine horsepower and hydraulic flow rate.',
      transcriptEn:
        'Every tractor and implement arrives with a specification sheet. On that sheet, you read engine power in horsepower or kilowatts, fuel tank capacity in liters, and tire pressure in bar. For example, our utility tractor delivers one hundred ten horsepower and lifts three thousand kilograms on the three-point hitch. Its fuel tank holds two hundred twenty liters, and the mounted boom sprayer has a working width of eighteen meters. Matching implement weight to tractor horsepower keeps work efficient and safe.',
      transcriptTranslation: {
        uz: 'Har bir traktor va qurol texnik pasport bilan keladi. Unda dvigatel quvvati ot kuchi yoki kilovattda, bak hajmi litrda, shina bosimi barda koʻrsatiladi. Masalan, universal traktormiz 110 ot kuchiga ega va osmada 3000 kilogramm yuk koʻtaradi. Yonilgʻi baki 220 litr sigʻadi, purkagichning ishchi kengligi esa 18 metr. Qurol ogʻirligini traktor quvvatiga moslash xavfsiz va tejamkor ishni taʼminlaydi.',
        en: 'Read horsepower, kilograms, liters, bar, and working width on machine spec sheets.',
        ru: 'К каждой машине прилагается спецификация: мощность в л. с. или кВт, объём бака в литрах, давление в барах. Например, трактор мощностью 110 л. с. поднимает 3000 кг на навеске, а ширина захвата опрыскивателя — 18 метров.',
      },
      chapters: [
        { t: 0, label: { uz: 'Quvvat birliklari', en: 'Power & Torque', ru: 'Мощность и момент' } },
        { t: 60, label: { uz: 'Sigʻim va bosim', en: 'Capacity & Pressure', ru: 'Объём и давление' } },
        { t: 120, label: { uz: 'Texnik savollar', en: 'Asking Spec Questions', ru: 'Вопросы по параметрам' } },
      ],
    },
    sections: [
      {
        id: 'sec-1-3-a',
        type: 'table',
        title: { uz: 'Oʻlchov birliklari jadvali', en: 'Standard Engineering Units', ru: 'Стандартные единицы измерения' },
        bodyEn:
          'Power: horsepower (HP) / kW | Torque: Newton-meter (Nm) | Pressure: bar | Liquid volume: liter (L) | Field area: hectare (ha) | Length/Width: meter (m), millimeter (mm).',
        explanation: {
          uz: 'Texnik hujjatlarda raqamdan keyin keluvchi birliklarni inglizcha toʻliq oʻqishni mashq qiling.',
          en: 'Learn to pronounce both the symbol and the full English unit.',
          ru: 'Научитесь правильно произносить сокращения и полные названия единиц.',
        },
      },
      {
        id: 'sec-1-3-b',
        type: 'example',
        title: { uz: 'Mashina pasporti namunasi', en: 'Sample Spec Sheet: AgroTrac 110', ru: 'Образец паспорта: AgroTrac 110' },
        bodyEn:
          'Engine Output: 110 HP | Fuel Tank Capacity: 220 liters | Rear Tire Pressure: 1.6 bar | Hitch Lift Capacity: 3,400 kg | Wheelbase: 2.5 meters.',
        explanation: {
          uz: 'Namuna pasport asosida texnik koʻrsatkichlarni solishtiring.',
          en: 'Notice how adjectives and units combine: "a 220-liter tank", "1.6 bar".',
          ru: 'Обратите внимание на построение характеристик в таблице.',
        },
      },
    ],
    keyTermIds: ['v_horsepower', 'v_torque', 'v_hectare', 'v_liter', 'v_bar', 'v_kilogram', 'v_ton', 'v_meter', 'v_millimeter', 'v_capacity', 'v_dimension', 'v_track'],
    grammarFocus: {
      title: {
        uz: 'How + sifat savollari (How wide / heavy / powerful?) va There is / There are',
        en: 'Spec Questions (How wide / heavy?) & There is / There are',
        ru: 'Вопросы с How + прилагательное и оборот There is / There are',
      },
      explanation: {
        uz: 'Oʻlcham soʻrash uchun "How wide is the header?" (Kengligi qancha?), "How heavy is the plough?" tuzilmasidan foydalaning. Jihoz mavjudligini aytishda birlikda "There is", koʻplikda "There are" ishlatiladi.',
        en: 'Ask technical measurements with "How + adjective + is/are...?". State parts present using "There is" (singular) and "There are" (plural).',
        ru: 'Задавайте вопросы о размерах через "How + прилагательное + is/are...?". Наличие узлов описывайте конструкциями There is / There are.',
      },
      examples: [
        'How wide is the cutting header? — It is six meters wide.',
        'How much fuel does the tank hold? — It holds 220 liters.',
        'There are six wheel bolts on each front hub.',
      ],
    },
    quizId: 'quiz-1-3',
    taskIds: ['task-write-1-3', 'task-listen-1-3'],
    innovationTaskId: 'innov-u1-scamper',
    gameIds: ['game-harvest-race', 'game-sentence-builder'],
    projectBrief: {
      id: 'proj-unit-1',
      title: {
        uz: '1-boʻlim loyihasi: Mashina texnik pasportini yozing',
        en: 'Unit 1 Project: Write a Machine Spec Profile',
        ru: 'Проект раздела 1: Составьте техпаспорт машины',
      },
      description: {
        uz: 'Oʻzingiz tanlagan bitta traktor, kombayn yoki seyalka uchun ingliz tilida qisqa texnik pasport va 3 ta asosiy afzallik yozing.',
        en: 'Create a structured English specification card for one tractor, combine, or seeder.',
        ru: 'Составьте краткую англоязычную спецификацию для выбранной сельхозмашины.',
      },
      stepsEn: [
        'Choose one farm machine and state its model type and CEFR-clear purpose.',
        'List 4 real measurements (horsepower, capacity, working width, weight).',
        'Write 3 Present Simple sentences describing what its key parts do.',
      ],
      templateEn:
        'Machine Name: ...\nMain Purpose: A ... is used to ...\nSpecifications:\n- Power: ... HP\n- Capacity: ... liters/kg\n- Working Width: ... meters\nKey Functions:\n1. The ... turns/lifts/places ...\n2. ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: 'Oʻzbekistonda keng tarqalgan 80–130 ot kuchili traktorlar 3–4 korpusli plug bilan eng optimal ishlaydi.',
      en: 'An 80–130 HP tractor typically matches a 3- or 4-furrow plough cleanly.',
      ru: 'Трактор мощностью 80–130 л. с. оптимально агрегатируется с 3–4-корпусным плугом.',
    },
  },
  // UNIT 2
  {
    id: 'lesson-2-1',
    unitId: 'unit-2',
    order: 1,
    level: 'A2',
    title: {
      uz: '2.1 Dizel dvigatelining ichki tuzilishi',
      en: '2.1 Diesel Engine Architecture & Moving Parts',
      ru: '2.1 Устройство дизельного двигателя',
    },
    objectives: [
      {
        uz: 'Porshen, silindr, tirsakli val va maxovik vazifalarini aytish',
        en: 'Explain the roles of pistons, cylinders, crankshaft, and flywheel',
        ru: 'Объяснять работу поршней, цилиндров, коленвала и маховика',
      },
      {
        uz: 'Dizel dvigatelida siqish orqali yonish tamoyilini tushunish',
        en: 'Describe how high compression ignites diesel fuel inside the cylinder',
        ru: 'Описывать принцип воспламенения от сжатия в дизельном двигателе',
      },
      {
        uz: 'Harakat yoʻnalishini (up and down, through, into) predloglari bilan aytish',
        en: 'Use motion prepositions (into, out of, up, down, through) accurately',
        ru: 'Использовать предлоги движения (into, out of, up, down, through)',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-2-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-2-1']?.videoId,
      captionsEn:
        'Inside a diesel engine, the piston moves up and down inside the cylinder. Combustion pushes the piston down and spins the crankshaft and heavy flywheel.',
      transcriptEn:
        'Most agricultural tractors rely on a four-stroke diesel engine because diesel delivers high torque at low RPM. Inside each steel cylinder, a piston travels up and down. First, clean air enters the cylinder and gets compressed until it becomes very hot. Next, the fuel injector sprays diesel mist into the chamber, and the heat ignites the fuel automatically without a spark plug. Expanding gas pushes the piston down, which turns the crankshaft and heavy flywheel smoothly to drive the transmission.',
      transcriptTranslation: {
        uz: 'Koʻpchilik traktorlar past aylanishda ham katta burovchi moment bergani uchun toʻrt taktli dizel dvigateldan foydalanadi. Har bir silindr ichida porshen yuqoriga va pastga harakatlanadi. Avval toza havo kiradi va juda qiziguncha siqiladi. Soʻngra forsunka dizelni purkaydi va shamchasiz oʻzi alanga oladi. Kengaygan gaz porshenni pastga itarib, tirsakli val va maxovikni aylantiradi.',
        en: 'Learn how air compression, fuel injection, pistons, and the crankshaft create rotary power.',
        ru: 'Большинство тракторов оснащается дизельными двигателями из-за высокого крутящего момента на низких оборотах. В цилиндре поршень движется вверх-вниз, сжимая воздух; затем форсунка впрыскивает топливо, которое воспламеняется от нагрева и вращает коленвал и маховик.',
      },
      chapters: [
        { t: 0, label: { uz: 'Porshen va silindr', en: 'Piston & Cylinder', ru: 'Поршень и цилиндр' } },
        { t: 65, label: { uz: 'Siqish va yonish', en: 'Compression Ignition', ru: 'Воспламенение от сжатия' } },
        { t: 135, label: { uz: 'Tirsakli val va maxovik', en: 'Crankshaft & Flywheel', ru: 'Коленвал и маховик' } },
      ],
    },
    sections: [
      {
        id: 'sec-2-1-a',
        type: 'diagram',
        title: { uz: 'Asosiy mexanik zanjir', en: 'From Linear Stroke to Rotation', ru: 'Преобразование хода поршня во вращение' },
        bodyEn:
          'Fuel Injector -> sprays mist into Cylinder -> Piston moves down -> Crankshaft converts straight motion into rotation -> Flywheel smooths torque -> Starter Motor engages flywheel teeth at cold start.',
        explanation: {
          uz: 'Chiziqli harakat qanday qilib aylanish harakatiga aylanishini bosqichma-bosqich kuzating.',
          en: 'Follow the mechanical chain from combustion to rotational speed (RPM).',
          ru: 'Проследите механическую цепочку от впрыска топлива до вращения маховика.',
        },
      },
      {
        id: 'sec-2-1-b',
        type: 'dialogue',
        title: { uz: 'Amaliyotchi va usta suhbati', en: 'Shop Floor Q&A', ru: 'Разговор с мастером' },
        bodyEn:
          'Trainee: "Why does a diesel engine have glow plugs instead of spark plugs?"\nMaster Mechanic: "Diesel ignites from hot compressed air. In cold winter mornings, glow plugs preheat the cylinder before the starter motor spins the flywheel."',
        explanation: {
          uz: 'Dizel va benzinli dvigatel oʻrtasidagi asosiy farqni ingliz tilida qisqa tushuntirish.',
          en: 'Notice the technical contrast between glow plugs (preheating) and spark plugs.',
          ru: 'Запомните разницу между свечами накаливания (glow plugs) и зажигания.',
        },
      },
    ],
    keyTermIds: ['v_engine', 'v_piston', 'v_cylinder', 'v_crankshaft', 'v_flywheel', 'v_fuel_injector', 'v_starter', 'v_glow_plug', 'v_rpm', 'v_idle'],
    grammarFocus: {
      title: {
        uz: 'Harakat va joylashuv predloglari (into, inside, out of, down, through)',
        en: 'Prepositions of Motion & Position (into, inside, through)',
        ru: 'Предлоги движения и положения в пространстве',
      },
      explanation: {
        uz: 'Ichkariga kirish — "into" (air enters into / is forced into the cylinder), ichida boʻlish — "inside", teshik/quvur orqali oʻtish — "through" (gas exits through the exhaust pipe).',
        en: 'Use "inside" for location, "into" for entry, and "through" for passage along pipes or filters.',
        ru: 'Используйте inside для положения внутри, into для направления внутрь и through для прохождения сквозь фильтр или трубу.',
      },
      examples: [
        'Clean air passes through the air filter into the cylinder.',
        'The piston moves up and down inside the cylinder.',
        'Burned gases exit through the exhaust pipe.',
      ],
    },
    quizId: 'quiz-2-1',
    taskIds: ['task-listen-2-1', 'task-speak-2-1'],
    innovationTaskId: 'innov-u2-whatif',
    gameIds: ['game-part-builder', 'game-machine-match'],
    professionalNote: {
      uz: 'Sovuq havoda starter bosishdan oldin choʻgʻlanma shamcha chirogʻi oʻchishini kuting — bu akkumulyatorni asraydi.',
      en: 'Waiting for the glow-plug indicator before cranking reduces starter wear.',
      ru: 'Ожидание отключения индикатора свечей накаливания снижает нагрузку на стартер.',
    },
  },
  {
    id: 'lesson-2-2',
    unitId: 'unit-2',
    order: 2,
    level: 'A2',
    title: {
      uz: '2.2 Yonilgʻi, havo va sovutish tizimlari',
      en: '2.2 Fuel, Air Intake & Cooling Systems',
      ru: '2.2 Топливная, воздушная и система охлаждения',
    },
    objectives: [
      {
        uz: 'Yonilgʻi baki, filtr, forsunka va turbokompressor vazifalarini aytish',
        en: 'Describe fuel tank, water separator, air filter, and turbocharger flow',
        ru: 'Описывать работу бака, фильтров, форсунки и турбокомпрессора',
      },
      {
        uz: 'Radiator, termostat va sovutish suyuqligi orqali qizib ketishning oldini olish',
        en: 'Explain how radiator, coolant, and thermostat prevent overheating',
        ru: 'Объяснять роль радиатора, антифриза и термостата в защите от перегрева',
      },
      {
        uz: '0-shartli gap (If + Present, Present) bilan sabab-oqibatni tuzish',
        en: 'Use Zero Conditional ("If + Present, Present") for technical facts',
        ru: 'Строить условные предложения 0-го типа (If + Present, Present) для закономерностей',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-2-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-2-2']?.videoId,
      captionsEn:
        'Clean air, clean diesel fuel, and steady coolant flow protect tractor engines in 40-degree summer heat.',
      transcriptEn:
        'Three supply systems keep a tractor running reliably all day: air, fuel, and cooling. First, the air filter traps dust before air enters the turbocharger. Second, the fuel filter removes dirt and water before diesel reaches the injectors. Third, the cooling system circulates coolant through the engine block and radiator, while the thermostat holds optimal temperature. If dust blocks the radiator screen, airflow drops and the engine overheats quickly. Also let a hot turbocharger idle for two minutes before shutoff.',
      transcriptTranslation: {
        uz: 'Uchta tizim traktorni kun boʻyi ishonchli ishlatadi: havo, yonilgʻi va sovutish. Havo filtri changni tutib qoladi, yonilgʻi filtri suv va kirni tozalaydi, sovutish tizimi esa radiator va termostat orqali haroratni ushlab turadi. Agar chang radiator toʻrini yopsa, dvigatel tezda qizib ketadi.',
        en: 'See how air filters, fuel separators, turbochargers, and cooling radiators protect engines.',
        ru: 'Три системы обеспечивают надёжную работу дизеля: воздушная, топливная и охлаждения. Фильтры очищают воздух и топливо от пыли и воды, а радиатор с термостатом поддерживают рабочую температуру.',
      },
      chapters: [
        { t: 0, label: { uz: 'Havo va turbo', en: 'Air Intake & Turbo', ru: 'Воздух и турбина' } },
        { t: 65, label: { uz: 'Yonilgʻi tozalash', en: 'Fuel Filtration', ru: 'Очистка топлива' } },
        { t: 125, label: { uz: 'Radiator va termostat', en: 'Cooling Circuit', ru: 'Охлаждение' } },
      ],
    },
    sections: [
      {
        id: 'sec-2-2-a',
        type: 'safety',
        title: { uz: 'Issiq radiator qopqogʻi xavfi', en: 'Hot Coolant Safety Warning', ru: 'Опасность горячего радиатора' },
        bodyEn:
          'Never open a hot radiator cap while the engine is steaming. Pressurized boiling coolant can spray out and cause severe burns. Wait until the temperature gauge drops and cover the cap with a thick cloth.',
        explanation: {
          uz: 'Issiq dvigatelda radiator qopqogʻini ochish qatʼiyan man etiladi — avval sovishini kuting.',
          en: 'Pressurized coolant flashes into steam if opened hot.',
          ru: 'Крышку горячего радиатора открывать опасно из-за выброса кипящего антифриза.',
        },
      },
      {
        id: 'sec-2-2-b',
        type: 'text',
        title: { uz: 'Changli sharoitda texnik qoida', en: 'Dusty Harvest Maintenance', ru: 'Работа в сильной пыли' },
        bodyEn:
          'During wheat harvest, chaff floats around the tractor hood. Mechanics blow dust off the radiator fins with compressed air and check the air filter indicator every evening.',
        explanation: {
          uz: 'Bugʻdoy oʻrimida radiator qanotlarini har oqshom siqilgan havo bilan puflash dvigatelni qizib ketishdan asraydi.',
          en: 'Daily radiator screen cleaning avoids midday overheating.',
          ru: 'Ежедневная продувка радиатора предотвращает перегрев в жаркую уборку.',
        },
      },
    ],
    keyTermIds: ['v_fuel_tank', 'v_fuel_filter', 'v_air_filter', 'v_radiator', 'v_coolant', 'v_thermostat', 'v_turbocharger', 'v_exhaust', 'v_spark_arrester', 'v_overheat'],
    grammarFocus: {
      title: {
        uz: 'Zero Conditional (0-shartli gap): Texnik sabab va natija',
        en: 'Zero Conditional (If + Present Simple, Present Simple)',
        ru: 'Условные предложения 0-го типа (технические факты)',
      },
      explanation: {
        uz: 'Doimiy texnik qonuniyatlarni aytishda "If + hozirgi zamon, hozirgi zamon" ishlatiladi: "If the radiator is dirty, the engine overheats."',
        en: 'Use Zero Conditional to express cause-and-effect facts that are always true in engineering.',
        ru: 'Для постоянных технических зависимостей обе части строятся в Present Simple.',
      },
      examples: [
        'If chaff blocks the radiator, engine temperature rises.',
        'If a fuel filter is clogged, the engine loses power.',
        'When the coolant warms up, the thermostat opens.',
      ],
    },
    quizId: 'quiz-2-2',
    taskIds: ['task-read-2-2', 'task-listen-2-2'],
    innovationTaskId: 'innov-u2-whatif',
    gameIds: ['game-fix-tractor', 'game-word-rocket'],
    professionalNote: {
      uz: 'Oddiy suv radiator ichida zang va qasmoq hosil qiladi; doimo maxsus antifriz-sovutkich ishlating.',
      en: 'Plain tap water causes scale and rust; always mix proper antifreeze coolant.',
      ru: 'Обычная вода вызывает накипь и коррозию — используйте качественный антифриз.',
    },
  },
  {
    id: 'lesson-2-3',
    unitId: 'unit-2',
    order: 3,
    level: 'A2',
    title: {
      uz: '2.3 Moylash, elektr zaryadlash va dvigatel koʻrigi',
      en: '2.3 Lubrication, Electrical Charging & Daily Engine Check',
      ru: '2.3 Смазка, электросистема и предсменный осмотр',
    },
    objectives: [
      {
        uz: 'Moy filtri, shchup, akkumulyator, generator va yuritma tasmasini tekshirish',
        en: 'Describe oil dipstick, oil filter, battery, alternator, and belt tension checks',
        ru: 'Описывать проверку масла щупом, фильтра, АКБ, генератора и ремня',
      },
      {
        uz: 'Dvigatel holati haqida qisqa smena oldi hisoboti yozish',
        en: 'Write a clear 50-word pre-shift engine inspection summary',
        ru: 'Писать краткий предсменный отчёт по состоянию двигателя',
      },
      {
        uz: '2-boʻlim loyihasini (Pre-Shift Engine Card) yakunlash',
        en: 'Complete Unit 2 Project: Pre-Shift Engine Inspection Card',
        ru: 'Выполнить проект Раздела 2: Карта осмотра двигателя',
      },
    ],
    estimatedMinutes: 18,
    video: {
      provider: VIDEO_CATALOG['lesson-2-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-2-3']?.videoId,
      captionsEn:
        'Before starting a tractor, check the dipstick on level ground, inspect the drive belt tension, and confirm clean battery terminals.',
      transcriptEn:
        'Good maintenance starts before turning the key. Park the tractor on flat ground and pull out the oil dipstick. Wipe it clean, reinsert it, and check that the oil sits between the MIN and MAX marks. Next, press the drive belt halfway between the pulley and alternator—it should deflect slightly, not feel loose or cracked. Finally, check battery terminals for white corrosion and inspect the oil filter housing for leaks. Ten minutes of inspection saves days of engine repair.',
      transcriptTranslation: {
        uz: 'Yaxshi parvarish kalitni burashdan oldin boshlanadi. Traktorni tekis joyga qoʻyib, moy shchupini chiqaring, arting va moy darajasi MIN hamda MAX belgilari orasidaligini tekshiring. Keyin yuritma tasmasining tarangligini generator shkivi oraligʻida bosing, akkumulyator klemmalarini va moy filtrini sizishga tekshiring.',
        en: 'Perform daily oil dipstick, fan belt tension, and battery charging checks step by step.',
        ru: 'Осмотр начинается до пуска: поставьте трактор ровно, протрите и проверьте масляный щуп, оцените натяжение ремня генератора и чистоту клемм аккумулятора.',
      },
      chapters: [
        { t: 0, label: { uz: 'Moy darajasi va filtr', en: 'Dipstick & Oil Filter', ru: 'Щуп и фильтр' } },
        { t: 60, label: { uz: 'Akkumulyator va tasma', en: 'Battery & Belt', ru: 'АКБ и приводной ремень' } },
        { t: 120, label: { uz: 'Smena oldi hisoboti', en: 'Pre-Shift Report', ru: 'Предсменный отчёт' } },
      ],
    },
    sections: [
      {
        id: 'sec-2-3-a',
        type: 'example',
        title: { uz: '4 bosqichli tekshiruv tartibi', en: 'Daily 4-Step Engine Check', ru: 'Ежедневная проверка за 4 шага' },
        bodyEn:
          '1. Park on level ground and wait 5 minutes.\n2. Wipe the dipstick, insert fully, and verify oil between MIN and MAX.\n3. Check coolant tank level and look for oil leaks around the filter.\n4. Press the alternator drive belt and check battery terminals.',
        explanation: {
          uz: 'Buyruq maylidagi feʼllar (Park, Wipe, Check, Press) koʻrsatmalar yozishda juda qulay.',
          en: 'Imperative verbs make daily checklists concise and unmistakable.',
          ru: 'Повелительное наклонение делает чек-листы краткими и понятными.',
        },
      },
    ],
    keyTermIds: ['v_oil_filter', 'v_dipstick', 'v_battery', 'v_alternator', 'v_belt', 'v_pulley', 'v_corrosion', 'v_leak', 'v_lubrication', 'v_inspect'],
    grammarFocus: {
      title: {
        uz: 'Buyruq mayli (Imperatives) va chastota ravishlari (always, never, daily)',
        en: 'Imperatives & Frequency Adverbs (always, never, before every shift)',
        ru: 'Повелительное наклонение и наречия частоты',
      },
      explanation: {
        uz: 'Koʻrsatma berishda feʼlning asosiy shakli ishlatiladi ("Check the oil level"). "Always" va "Never" odatda asosiy feʼldan oldin keladi ("Never open a hot radiator").',
        en: 'Start checklist steps with the base verb. Place "always" or "never" right before the base verb for safety rules.',
        ru: 'Инструкции начинаются с начальной формы глагола. Слова always и never ставятся перед основным глаголом.',
      },
      examples: [
        'Always wipe the dipstick with a clean cloth before reading it.',
        'Check alternator belt tension every morning.',
        'Never ignore a flashing low oil pressure light.',
      ],
    },
    quizId: 'quiz-2-3',
    taskIds: ['task-write-2-3', 'task-speak-2-3'],
    innovationTaskId: 'innov-u2-whatif',
    gameIds: ['game-spelling-bee', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-2',
      title: {
        uz: '2-boʻlim loyihasi: Smena oldi dvigatel koʻrigi kartasi',
        en: 'Unit 2 Project: Pre-Shift Engine Inspection Card',
        ru: 'Проект раздела 2: Карта предсменного осмотра двигателя',
      },
      description: {
        uz: 'Talabalar yoki operatorlar uchun 5 bandli inglizcha dvigatel tekshiruv varaqasi tuzing.',
        en: 'Design a practical 5-step English engine inspection checklist for tractor operators.',
        ru: 'Составьте практический чек-лист осмотра двигателя на 5 пунктов на английском языке.',
      },
      stepsEn: [
        'Write 5 numbered checks covering oil, coolant, air filter, belt, and battery.',
        'Include 1 Zero Conditional warning ("If ..., ...").',
        'Sign off with a short sample operator status line.',
      ],
      templateEn:
        'Pre-Shift Diesel Engine Checklist:\n1. Check ...\n2. Inspect ...\n3. Verify ...\n4. Test ...\n5. Clean ...\nSafety Note: If ..., then ...\nOperator Status: ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: 'Oʻlchov paytida traktor qiya tursa, karterdagi moy bir tomonga oqib, shchup notoʻgʻri natija beradi.',
      en: 'Checking oil on a slope gives false dipstick readings.',
      ru: 'Проверка уровня масла на уклоне искажает показания щупа.',
    },
  },
];
