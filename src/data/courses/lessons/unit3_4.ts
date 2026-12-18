import { VIDEO_CATALOG } from '@/src/data/videoCatalog';
import type { Lesson } from '@/src/types';

export const LESSONS_UNIT_3_4: Lesson[] = [
  {
    id: 'lesson-3-1',
    unitId: 'unit-3',
    order: 1,
    level: 'A2',
    title: {
      uz: '3.1 Gidravlik zanjir: nasos, klapan va silindr',
      en: '3.1 The Hydraulic Circuit: Pump, Valve & Cylinder',
      ru: '3.1 Гидравлический контур: насос, распределитель, цилиндр',
    },
    objectives: [
      {
        uz: 'Gidrobak, gidronasos, taqsimlagich klapan va gidrosilindr vazifalarini aytish',
        en: 'Explain reservoir, pump, control valve, hydraulic hose, and cylinder flow',
        ru: 'Объяснять цикл работы гидробака, насоса, клапана, рукава и цилиндра',
      },
      {
        uz: 'Saqlovchi klapan (relief valve) va moy salnigi ahamiyatini tushuntirish',
        en: 'Describe how relief valves and oil seals protect hydraulic lines',
        ru: 'Объяснять роль предохранительного клапана и уплотнений',
      },
      {
        uz: 'Qiyosiy sifatlarni (higher pressure, heavier load, safer than) ishlatish',
        en: 'Compare mechanical and hydraulic power using comparative adjectives',
        ru: 'Сравнивать системы с помощью степеней сравнения прилагательных',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-3-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-3-1']?.videoId,
      captionsEn:
        'A hydraulic pump draws clean fluid from the reservoir and pushes it through control valves into hydraulic cylinders to lift heavy implements smoothly.',
      transcriptEn:
        'Hydraulics give modern tractors enormous lifting force with tiny control levers. First, the hydraulic pump pulls clean oil from the reservoir. Next, pressurized fluid travels through reinforced hydraulic hoses to the control valve inside the cab. When the operator moves the lever, oil enters the hydraulic cylinder and extends the steel piston rod to raise a heavy plough or loader bucket. Meanwhile, a relief valve opens if system pressure climbs too high, and rubber oil seals keep fluid from leaking past moving rods.',
      transcriptTranslation: {
        uz: 'Gidravlika zamonaviy traktorlarga kichik dastak orqali ulkan yuk koʻtarish kuchini beradi. Avval gidronasos gidrobakdan toza moyni oladi va bosimli shlanglar orqali taqsimlagich klapanga yuboradi. Operator dastakni surganda moy gidrosilindrga kirib, ogʻir plugni koʻtaradi. Bosim meʼyordan oshsa, saqlovchi klapan ochiladi.',
        en: 'Trace oil from the hydraulic reservoir through pump, control valve, and lifting cylinder.',
        ru: 'Гидравлика позволяет управлять огромными нагрузками лёгким движением рычага. Насос забирает масло из бака, подаёт его под давлением через рукава к распределителю, а затем в гидроцилиндр. Предохранительный клапан сбрасывает избыточное давление.',
      },
      chapters: [
        { t: 0, label: { uz: 'Gidravlika asoslari', en: 'Hydraulic Loop', ru: 'Гидроконтур' } },
        { t: 70, label: { uz: 'Shlang va klapanlar', en: 'Hoses & Relief Valve', ru: 'Рукава и клапаны' } },
        { t: 140, label: { uz: 'Bosim xavfsizligi', en: 'Pin-Hole Leak Warning', ru: 'Опасность течи' } },
      ],
    },
    sections: [
      {
        id: 'sec-3-1-a',
        type: 'diagram',
        title: { uz: 'Yopiq gidravlik zanjir', en: 'Hydraulic Power Loop', ru: 'Цикл работы гидросистемы' },
        bodyEn:
          'Hydraulic Reservoir (stores clean fluid) -> Hydraulic Pump (creates flow) -> Control Valve (routes fluid up/down) -> Hydraulic Cylinder (lifts load) -> Return Line back to tank.',
        explanation: {
          uz: 'Har bir tugunning inglizcha nomini va zanjirdagi oʻrnini eslab qoling.',
          en: 'Hydraulic systems multiply operator hand force safely through incompressible oil.',
          ru: 'Гидросистема многократно усиливает действие оператора за счёт несжимаемости масла.',
        },
      },
      {
        id: 'sec-3-1-b',
        type: 'safety',
        title: { uz: 'Yuqori bosimli oqish xavfi', en: 'Never Touch a Hydraulic Leak', ru: 'Не проверяйте течь рукой' },
        bodyEn:
          'Hydraulic hoses operate above 180 bar. A tiny pinhole leak shoots invisible fluid fast enough to penetrate work gloves and skin. Always lower implements, stop the engine, release pressure, and use cardboard—never your hand—to locate leaks.',
        explanation: {
          uz: '180 bar bosimli mikro-oqish qoʻlqopni ham teshib oʻtishi mumkin. Oqishni karton boʻlagi bilan tekshiring!',
          en: 'Always relieve system pressure and use cardboard to spot leaks.',
          ru: 'При поиске свища под давлением пользуйтесь картоном, а не рукой.',
        },
      },
    ],
    keyTermIds: ['v_hydraulic_pump', 'v_hydraulic_cylinder', 'v_hydraulic_hose', 'v_control_valve', 'v_hydraulic_fluid', 'v_reservoir', 'v_coupler', 'v_seal', 'v_pressure', 'v_relief_valve', 'v_leak'],
    grammarFocus: {
      title: {
        uz: 'Qiyosiy sifatlar (Comparative Adjectives: -er than / more ... than)',
        en: 'Comparative Adjectives (faster than, more powerful than)',
        ru: 'Сравнительная степень прилагательных',
      },
      explanation: {
        uz: 'Qisqa sifatlarga "-er + than" (stronger than, safer than), uzun sifatlarga "more + sifat + than" (more accurate than, more efficient than) qoʻyiladi.',
        en: 'Add -er (+ than) to short adjectives (stronger, faster) and use "more ... than" with longer adjectives (more reliable, more precise).',
        ru: 'К коротким прилагательным добавляется -er (+ than), а перед длинными ставится more (... than).',
      },
      examples: [
        'A hydraulic lift is much stronger than a manual lever.',
        'Quick-release couplers are cleaner and faster than threaded fittings.',
        'High-pressure oil is more dangerous than warm coolant.',
      ],
    },
    quizId: 'quiz-3-1',
    taskIds: ['task-listen-3-1', 'task-read-3-1'],
    innovationTaskId: 'innov-u3-improve',
    gameIds: ['game-part-builder', 'game-machine-match'],
    professionalNote: {
      uz: 'Tez ulagich muftani (quick coupler) ulashdan oldin changni artish gidromoyning ifloslanishini oldini oladi.',
      en: 'Wiping dust off quick couplers before connecting prevents valve contamination.',
      ru: 'Протирка муфт перед подключением защищает распределитель от грязи.',
    },
  },
  {
    id: 'lesson-3-2',
    unitId: 'unit-3',
    order: 2,
    level: 'A2',
    title: {
      uz: '3.2 Transmissiya, uzatmalar qutisi va differensial',
      en: '3.2 Gearbox, Clutch, 4WD & Differential Lock',
      ru: '3.2 Коробка передач, сцепление, полный привод и дифференциал',
    },
    objectives: [
      {
        uz: 'Mufta, uzatmalar qutisi, 4WD va differensial blokirovkasini tushuntirish',
        en: 'Explain clutch, gearbox ranges, 4WD engagement, and differential lock',
        ru: 'Объяснять работу сцепления, диапазонов КПП, полного привода и блокировки',
      },
      {
        uz: 'Ogʻir dala va yoʻl uchun toʻgʻri uzatma tanlashni ingliz tilida aytish',
        en: 'Describe when to engage low gear or differential lock in muddy conditions',
        ru: 'Объяснять выбор пониженной передачи и блокировки в сложных условиях',
      },
      {
        uz: 'Orttirma sifatlarni (the lowest gear, the most reliable) qoʻllash',
        en: 'Use superlative adjectives (the highest torque, the smoothest shift)',
        ru: 'Употреблять превосходную степень прилагательных',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-3-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-3-2']?.videoId,
      captionsEn:
        'The clutch connects engine power to the gearbox. Select low range for heavy ploughing, and use differential lock only when driving straight.',
      transcriptEn:
        'Engine torque reaches tractor wheels through the transmission. First, the clutch disc smoothly connects or disconnects the spinning flywheel from the gearbox. Inside the gearbox, steel gears let operators trade speed for pulling force: low gear gives maximum traction for ploughing, while high gear works best for road transport. On wet soil, engaging four-wheel drive (4WD) and the differential lock prevents wheel slip—but remember to unlock the differential before turning at the headland!',
      transcriptTranslation: {
        uz: 'Dvigatel quvvati gʻildiraklarga transmissiya orqali yetib boradi. Avval mufta maxovikni uzatmalar qutisidan ajratadi yoki ulaydi. Past uzatmalar ogʻir shudgorlash uchun katta tortish kuchi beradi, yuqori uzatmalar esa yoʻlda yurish uchun. Nam tuproqda 4WD va differensial blokirovkasi sirpanishni kamaytiradi, lekin burilishdan oldin blokirovkani oʻchiring!',
        en: 'Understand clutch action, gear ranges, 4WD traction, and straight-line differential locking.',
        ru: 'Крутящий момент передаётся через сцепление и коробку передач. Пониженный ряд даёт тягу для вспашки, а повышенный — скорость на перегонах. На влажной почве подключают 4WD и блокировку дифференциала, отключая её перед поворотом.',
      },
      chapters: [
        { t: 0, label: { uz: 'Mufta va uzatmalar', en: 'Clutch & Gearbox', ru: 'Сцепление и КПП' } },
        { t: 65, label: { uz: '4WD va tortish', en: '4WD & Traction', ru: 'Полный привод и тяга' } },
        { t: 130, label: { uz: 'Differensial qoidasi', en: 'Differential Lock Rule', ru: 'Правило блокировки' } },
      ],
    },
    sections: [
      {
        id: 'sec-3-2-a',
        type: 'text',
        title: { uz: 'Uzatma va tortish muvozanati', en: 'Gear Selection & Traction', ru: 'Выбор передачи и тяга' },
        bodyEn:
          'Heavy tillage demands low forward speed and high torque. Modern powershift transmissions allow shifting under load without pressing the clutch pedal, while hydrostatic drives give smooth variable speed for precision loaders and sprayers.',
        explanation: {
          uz: 'Mexanik, Powershift va gidrostatik transmissiyalar oʻrtasidagi asosiy farqlarni bilib oling.',
          en: 'Compare mechanical, powershift, and hydrostatic drivetrains.',
          ru: 'Сравните механическую, Powershift и гидростатическую трансмиссии.',
        },
      },
      {
        id: 'sec-3-2-b',
        type: 'dialogue',
        title: { uz: 'Daladagi maslahat', en: 'Muddy Headland Coaching', ru: 'Подсказка в поле' },
        bodyEn:
          'Instructor: "Your rear right tire is spinning in wet clay. What should you engage?"\nStudent: "I will engage 4WD and press the differential lock while driving straight—then release it before I turn!"',
        explanation: {
          uz: 'Burilish paytida differensial blokirovkasi yoniq qolsa, oʻqlar va tishli gʻildiraklarga zarar yetadi.',
          en: 'Never steer sharp corners with the differential lock engaged.',
          ru: 'Не выполняйте крутые повороты с включённой блокировкой дифференциала.',
        },
      },
    ],
    keyTermIds: ['v_gearbox', 'v_clutch', 'v_gear', 'v_transmission', 'v_differential', 'v_4wd', 'v_traction', 'v_brake', 'v_steering', 'v_engage'],
    grammarFocus: {
      title: {
        uz: 'Orttirma sifatlar (Superlatives: the + -est / the most ...)',
        en: 'Superlative Adjectives (the highest torque, the most efficient)',
        ru: 'Превосходная степень прилагательных',
      },
      explanation: {
        uz: 'Eng yuqori yoki eng past darajani koʻrsatish uchun "the + qisqa sifat + -est" (the lowest gear, the widest tire) yoki "the most + uzun sifat" (the most reliable system) ishlatiladi.',
        en: 'Use "the + -est" for short adjectives and "the most + adjective" for longer ones.',
        ru: 'Для коротких слов используйте "the + -est", для длинных — "the most + прилагательное".',
      },
      examples: [
        'First gear delivers the highest pulling force in the field.',
        'A powershift gearbox offers the smoothest shift under heavy load.',
        'Keeping brake pedals locked together is the safest rule on public roads.',
      ],
    },
    quizId: 'quiz-3-2',
    taskIds: ['task-listen-3-2', 'task-speak-3-2'],
    innovationTaskId: 'innov-u3-improve',
    gameIds: ['game-harvest-race', 'game-sentence-builder'],
    professionalNote: {
      uz: 'Asfalt yoʻlga chiqishdan oldin ikkala tormoz pedalini biriktiruvchi qulf bilan bogʻlang.',
      en: 'Always latch left and right brake pedals together before highway driving.',
      ru: 'Перед выездом на дорогу всегда сблокируйте левую и правую педали тормоза.',
    },
  },
  {
    id: 'lesson-3-3',
    unitId: 'unit-3',
    order: 3,
    level: 'A2',
    title: {
      uz: '3.3 Quvvat olish vali (QQV / PTO) va uch nuqtali osma',
      en: '3.3 PTO Shaft, Drives & Three-Point Hitch Setup',
      ru: '3.3 Вал отбора мощности (ВОМ) и трёхточечная навеска',
    },
    objectives: [
      {
        uz: 'QQV (PTO), kardan sharniri, zanjir va yulduzcha qismlarini nomlash',
        en: 'Describe PTO shaft, universal joint, guard shield, chain, and sprocket',
        ru: 'Описывать ВОМ, карданный шарнир, защитный кожух, цепную передачу',
      },
      {
        uz: '540 va 1000 aylanish/min QQV standartlarini xavfsiz tanlash',
        en: 'Match implement speed ratings (540 vs 1,000 RPM) safely',
        ru: 'Правильно подбирать режим ВОМ (540 или 1000 об/мин)',
      },
      {
        uz: '3-boʻlim loyihasini (Hydraulic & PTO Comparison) topshirish',
        en: 'Complete Unit 3 Project: Compare Mechanical vs Hydraulic Drives',
        ru: 'Выполнить проект Раздела 3: Сравнение приводов',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-3-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-3-3']?.videoId,
      captionsEn:
        'The PTO shaft transfers rotary power from the tractor engine directly to balers, mowers, and sprayers at 540 or 1,000 RPM.',
      transcriptEn:
        'To run moving parts on a baler, mower, or fertilizer spreader, a tractor uses its Power Take-Off, or PTO shaft. A telescoping driveshaft with universal joints links the tractor PTO stub to the implement gearbox. Standard PTO speeds are five hundred forty or one thousand RPM, so operators must always check the machine manual before engaging power. Finally, every spinning PTO shaft must keep its plastic safety guard unbroken, and mechanics must disengage the PTO completely before climbing down.',
      transcriptTranslation: {
        uz: 'Press-yigʻuvchi, oʻroq yoki oʻgʻit sepuvchi qismlarini aylantirish uchun traktor quvvat olish validan (QQV / PTO) foydalanadi. Kardan sharnirli val traktor QQVni qurol reduktoriga ulaydi. Standart tezliklar 540 yoki 1000 ayl/min boʻladi. Har doim plastik himoya gʻilofi butun boʻlishini taʼminlang va kabinadan tushishdan oldin QQVni oʻchiring.',
        en: 'Connect rotary implements safely with matching PTO speeds and full plastic guards.',
        ru: 'Для привода косилок и прессов используется вал отбора мощности (ВОМ) через карданный вал с крестовинами. Стандартные скорости — 540 или 1000 об/мин. Защитный кожух должен быть полностью исправен.',
      },
      chapters: [
        { t: 0, label: { uz: 'QQV va kardan', en: 'PTO & U-Joint', ru: 'ВОМ и кардан' } },
        { t: 65, label: { uz: '540 vs 1000 RPM', en: 'Matching RPM', ru: 'Выбор оборотов' } },
        { t: 130, label: { uz: 'Himoya gʻilofi', en: 'PTO Guard Safety', ru: 'Защитный кожух' } },
      ],
    },
    sections: [
      {
        id: 'sec-3-3-a',
        type: 'text',
        title: { uz: 'Mexanik va gidravlik uzatish qiyosi', en: 'PTO vs Hydraulic Implement Drives', ru: 'Сравнение ВОМ и гидропривода' },
        bodyEn:
          'A PTO shaft transfers high mechanical power efficiently to heavy balers and rotary tillers, whereas hydraulic hoses are easier to route around folding booms and loader arms.',
        explanation: {
          uz: 'Qaysi qurolga QQV, qaysisiga esa gidravlika qulayroq ekanini taqqoslang.',
          en: 'Compare mechanical efficiency (PTO) with routing flexibility (hydraulics).',
          ru: 'Сравните высокий КПД механического ВОМ и гибкость гидравлического привода.',
        },
      },
    ],
    keyTermIds: ['v_pto', 'v_universal_joint', 'v_chain', 'v_sprocket', 'v_bearing', 'v_guard', 'v_attach', 'v_detach', 'v_rotate', 'v_hitch'],
    grammarFocus: {
      title: {
        uz: 'Maqsad koʻrsatkichi ("to + verb" va "used for + -ing")',
        en: 'Expressing Purpose ("to + infinitive" vs "used for + -ing")',
        ru: 'Выражение цели ("to + глагол" и "used for + -ing")',
      },
      explanation: {
        uz: 'Asbob yoki tugun vazifasini aytishda "A PTO is used to drive a mower" yoki "A PTO is used for driving a mower" shaklidan foydalaniladi.',
        en: 'Use "to + base verb" or "for + verb-ing" to explain what an agricultural component is designed to do.',
        ru: 'Используйте "to + инфинитив" или "for + герундий (-ing)" для описания назначения узла.',
      },
      examples: [
        'A PTO shaft is used to transfer rotary power to a baler.',
        'The top link is used for adjusting plough angle.',
        'Operators lower the three-point hitch to attach a seeder.',
      ],
    },
    quizId: 'quiz-3-3',
    taskIds: ['task-write-3-3', 'task-read-3-3'],
    innovationTaskId: 'innov-u3-improve',
    gameIds: ['game-safety-detective', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-3',
      title: {
        uz: '3-boʻlim loyihasi: Gidravlika va QQV qiyosiy varaqasi',
        en: 'Unit 3 Project: Compare PTO and Hydraulic Drives',
        ru: 'Проект раздела 3: Сравнение ВОМ и гидропривода',
      },
      description: {
        uz: 'Kamida 3 ta qiyosiy (-er / more / most) va maqsad (to / for) gapidan foydalanib, qisqa tahlil yozing.',
        en: 'Write a short technical comparison of PTO shafts and hydraulic drives.',
        ru: 'Напишите краткое сравнение механического привода ВОМ и гидравлики.',
      },
      stepsEn: [
        'State what a PTO shaft is used to drive and what hydraulics lift.',
        'Write 2 comparative sentences (stronger/faster/cleaner/more flexible).',
        'Add 1 mandatory safety rule for PTO shields or hydraulic pressure.',
      ],
      templateEn:
        'Power Transfer Comparison:\nA PTO shaft is used to ...\nA hydraulic system is used for ...\nComparison:\n1. ...\n2. ...\nSafety Rule: Always ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: '540 RPM uchun moʻljallangan qurolni aslo 1000 RPM QQVga ulamang — reduktor sinishi xavfi bor.',
      en: 'Never run a 540-RPM implement on a 1,000-RPM PTO output.',
      ru: 'Никогда не подключайте орудие на 540 об/мин к валу на 1000 об/мин.',
    },
  },
  // UNIT 4
  {
    id: 'lesson-4-1',
    unitId: 'unit-4',
    order: 1,
    level: 'A2',
    title: {
      uz: '4.1 Ustaxona qoʻl asboblari va mahkamlagichlar',
      en: '4.1 Essential Workshop Hand Tools & Fasteners',
      ru: '4.1 Ручной инструмент мастерской и крепёж',
    },
    objectives: [
      {
        uz: 'Kalit, golovka, treshchotka, otvertka, ombur, domkrat va tayanchlarni nomlash',
        en: 'Name wrench, socket, ratchet, screwdriver, pliers, grease gun, jack, and wheel chock',
        ru: 'Называть гаечный ключ, головку, трещотку, отвёртку, шприц, домкрат и упоры',
      },
      {
        uz: 'Bolt, gayka, shayba va rezba qismlarini toʻgʻri ajratish',
        en: 'Distinguish bolts, nuts, lock washers, and safe lifting tools',
        ru: 'Различать болты, гайки, шайбы и страховочные опоры',
      },
      {
        uz: 'Koʻrsatmalarni ketma-ketlikda berish (First chock..., Then lift...)',
        en: 'Give clear workshop step instructions using sequence imperatives',
        ru: 'Давать пошаговые инструкции в мастерской',
      },
    ],
    estimatedMinutes: 15,
    video: {
      provider: VIDEO_CATALOG['lesson-4-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-4-1']?.videoId,
      captionsEn:
        'Organize every tool on the workbench: wrenches, sockets, screwdrivers, pliers, grease gun, hydraulic jack, and safety support stands.',
      transcriptEn:
        'Every clean workshop starts with knowing the right tool for each job. To loosen rusted wheel nuts, mechanics select a thick socket and a ratchet handle instead of pliers. When tightening smaller hose clamps, use a flathead or Phillips screwdriver. For daily bearing care, attach a grease gun onto each grease fitting cleanly. Before lifting any tractor axle with a hydraulic jack, always place wheel chocks under the opposite tires and support the chassis on solid steel stands—never crawl under a jack alone.',
      transcriptTranslation: {
        uz: 'Har bir tartibli ustaxona toʻgʻri asbob tanlashdan boshlanadi. Zanglagan gʻildirak gaykalarini boʻshatish uchun ombur emas, golovka va treshchotka tanlanadi. Shlang xamutlari uchun otvertka, podshipniklarni moylash uchun shprits ishlatiladi. Traktor oʻqini domkrat bilan koʻtarishdan oldin qarshi gʻildiraklarga tayanch (bashmak) qoʻying va shassi ostiga tayanch stoyka oʻrnating.',
        en: 'Pick the right wrench, socket, screwdriver, grease gun, wheel chock, and support stand.',
        ru: 'Грамотная работа начинается с правильного выбора инструмента: торцевая головка и трещотка для гаек, отвёртка для хомутов, смазочный шприц для пресс-маслёнок, башмаки и страховочные стойки при подъёме домкратом.',
      },
      chapters: [
        { t: 0, label: { uz: 'Kalit va golovkalar', en: 'Wrenches & Sockets', ru: 'Ключи и головки' } },
        { t: 55, label: { uz: 'Moylash shpritsi', en: 'Grease Gun & Fittings', ru: 'Шприцевание' } },
        { t: 110, label: { uz: 'Domkrat va tayanch', en: 'Jacks & Wheel Chocks', ru: 'Домкрат и стойки' } },
      ],
    },
    sections: [
      {
        id: 'sec-4-1-a',
        type: 'table',
        title: { uz: 'Ustaxona asboblari va qoʻllanilishi', en: 'Hand Tools Quick Reference', ru: 'Справочник ручного инструмента' },
        bodyEn:
          'Wrench / Spanner -> turn hex bolts & nuts | Socket & Ratchet -> tighten bolts quickly in tight corners | Grease Gun -> pump lubricant into bearings | Wheel Chock -> stop tractor wheels from rolling.',
        explanation: {
          uz: 'Inglizcha asbob nomlari va ular bilan ishlatiladigan feʼllarni (loosen, tighten, pump, block) juftlab oʻrganing.',
          en: 'Learn each tool alongside its main workshop action verb.',
          ru: 'Изучайте названия инструментов в паре с глаголами действия.',
        },
      },
    ],
    keyTermIds: ['v_wrench', 'v_socket', 'v_ratchet', 'v_screwdriver', 'v_pliers', 'v_hammer', 'v_grease_gun', 'v_jack', 'v_chock', 'v_bolt', 'v_nut', 'v_washer', 'v_workbench'],
    grammarFocus: {
      title: {
        uz: 'Koʻrsatma zanjirlari va "with / without" vosita predloglari',
        en: 'Tool Prepositions ("with a wrench", "without stands") & Imperatives',
        ru: 'Предлог инструмента "with" и пошаговые инструкции',
      },
      explanation: {
        uz: 'Qaysi asbob yordamida bajarilishini koʻrsatish uchun "with + asbob" ishlatiladi: "Tighten the bolt with a 19-mm wrench." "Without" esa "...siz" maʼnosini beradi.',
        en: 'Use "with + tool" to specify the instrument used for a task, and "without" for missing equipment.',
        ru: 'Инструмент действия вводится предлогом "with", а его отсутствие — "without".',
      },
      examples: [
        'Loosen the drain plug with a 17-mm socket.',
        'Pump fresh grease into the hitch bearing with a grease gun.',
        'Never work under a tractor without heavy support stands.',
      ],
    },
    quizId: 'quiz-4-1',
    taskIds: ['task-listen-4-1', 'task-speak-4-1'],
    innovationTaskId: 'innov-u4-design',
    gameIds: ['game-machine-match', 'game-spelling-bee'],
    professionalNote: {
      uz: 'Oʻzbek va rus ustaxonalarida «klyuch» / «spanners» (UK) va «wrench» (US) bir xil maʼnoda ishlatiladi.',
      en: 'UK manuals say "spanner", while US manuals say "wrench".',
      ru: 'В британских руководствах ключ называется "spanner", в американских — "wrench".',
    },
  },
  {
    id: 'lesson-4-2',
    unitId: 'unit-4',
    order: 2,
    level: 'A2',
    title: {
      uz: '4.2 Elektr asboblar, moment kaliti va kompressor',
      en: '4.2 Power Tools, Torque Wrenches & Compressors',
      ru: '4.2 Электроинструмент, динамометрический ключ и компрессор',
    },
    objectives: [
      {
        uz: 'Dinamometrik (moment) kalit bilan bolt tortish kuchini Nyuton-metrda sozlash',
        en: 'Use a torque wrench correctly to tighten bolts to Newton-meter (Nm) specs',
        ru: 'Применять динамометрический ключ для затяжки с точным моментом (Н·м)',
      },
      {
        uz: 'Parmalash dastgohi, bolgarka, payvandlagich va kompressor xavfsizligini aytish',
        en: 'Describe drill, angle grinder, welder, and air compressor operations',
        ru: 'Описывать работу дрелью, УШМ, сваркой и компрессором',
      },
      {
        uz: 'Iltimos va koʻrsatmalarni "Can / Could you pass...?" shaklida aytish',
        en: 'Make polite workshop requests with "Could you pass / hold / check...?"',
        ru: 'Формулировать вежливые просьбы в мастерской',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-4-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-4-2']?.videoId,
      captionsEn:
        'A torque wrench clicks when a wheel bolt reaches its exact Newton-meter spec. Air compressors power impact tools and clean chaff from radiators.',
      transcriptEn:
        'Hand wrenches are great for general work, but critical bolts require exact tension. A torque wrench measures twisting force in Newton-meters so wheel lugs and cylinder head bolts are neither too loose nor overtightened. In the fabrication bay, mechanics use a cordless drill for steel brackets, an angle grinder to smooth rough welds, a welder to repair cracked frames, and an air compressor to inflate tires or blow dust from dry air filters. Always wear safety goggles whenever power tools spin.',
      transcriptTranslation: {
        uz: 'Oddiy kalit umumiy ishlar uchun qulay, ammo muhim boltlar aniq kuchni talab qiladi. Moment kaliti burovchi kuchni Nyuton-metrda oʻlchab, belgilangan meʼyorga yetganda chertib ogohlantiradi. Ustaxonada metall kronshteynlar uchun drel, chokni silliqlash uchun bolgarka, ramani taʼmirlash uchun payvandlagich va shina damlash uchun kompressor qoʻllaniladi.',
        en: 'Set torque specs in Newton-meters and work safely with grinders, welders, and compressors.',
        ru: 'Ответственный крепёж затягивают динамометрическим ключом с контролем момента в Н·м. В цеху также применяют дрель, угловую шлифмашину (болгарку), сварочный аппарат и компрессор в защитных очках.',
      },
      chapters: [
        { t: 0, label: { uz: 'Moment kaliti', en: 'Using a Torque Wrench', ru: 'Динамометрический ключ' } },
        { t: 60, label: { uz: 'Elektr asboblar', en: 'Drill, Grinder, Welder', ru: 'Электроинструмент' } },
        { t: 125, label: { uz: 'Kompressor qoidasi', en: 'Compressed Air Safety', ru: 'Работа с компрессором' } },
      ],
    },
    sections: [
      {
        id: 'sec-4-2-a',
        type: 'dialogue',
        title: { uz: 'Gʻildirak boltini tortish suhbati', en: 'Torque Spec Workshop Check', ru: 'Контроль момента затяжки' },
        bodyEn:
          'Mechanic: "Could you hand me the torque wrench and the 24-millimeter socket?"\nAssistant: "Here you go. What is the rear wheel torque spec in the manual?"\nMechanic: "Three hundred twenty Newton-meters. Let us tighten them in a star pattern until it clicks."',
        explanation: {
          uz: 'Gʻildirak boltlarini «yulduzcha» tartibida navbat bilan tortish disk qiyshayishining oldini oladi.',
          en: 'Tighten wheel lugs in a star pattern to keep the rim flat on the hub.',
          ru: 'Затягивайте колёсные болты крест-накрест («звездой») для равномерной посадки.',
        },
      },
    ],
    keyTermIds: ['v_torque_wrench', 'v_newton_meter', 'v_drill', 'v_grinder', 'v_welder', 'v_compressor', 'v_chisel', 'v_workshop', 'v_tighten', 'v_fasten'],
    grammarFocus: {
      title: {
        uz: 'Ehtiyotkor iltimoslar (Could you...?) va ravishlar (-ly: carefully, evenly)',
        en: 'Polite Requests (Could you...?) & Manner Adverbs (-ly)',
        ru: 'Вежливые просьбы и наречия образа действия (-ly)',
      },
      explanation: {
        uz: 'Ish joyida hamkasbdan asbob soʻrashda "Could you pass the torque wrench?" ishlatiladi. Harakat qanday bajarilishini aytish uchun "-ly" qoʻshiladi: evenly (bir tekis), smoothly (ravon), carefully (ehtiyotkorlik bilan).',
        en: 'Ask coworkers politely with "Could you...?" and describe precision with -ly adverbs (evenly, slowly, firmly).',
        ru: 'Просите помочь фразой "Could you...?", а качество выполнения описывайте наречиями на -ly.',
      },
      examples: [
        'Could you check the air pressure gauge on the compressor?',
        'Tighten the cylinder head bolts evenly in three stages.',
        'Hold the angle grinder firmly with both hands.',
      ],
    },
    quizId: 'quiz-4-2',
    taskIds: ['task-speak-4-2', 'task-read-4-2'],
    innovationTaskId: 'innov-u4-design',
    gameIds: ['game-sentence-builder', 'game-word-rocket'],
    professionalNote: {
      uz: 'Ishlatib boʻlgach, mexanik moment kalitini eng past shkalaga qaytarib qoʻying — prujina aniqligini yoʻqotmaydi.',
      en: 'Dial a click-type torque wrench back to its lowest setting after use.',
      ru: 'После работы скрутите шкалу динамометрического ключа до минимума для сохранения точности.',
    },
  },
  {
    id: 'lesson-4-3',
    unitId: 'unit-4',
    order: 3,
    level: 'A2',
    title: {
      uz: '4.3 Shtangensirkul, shup, manometr va multimetr',
      en: '4.3 Measuring with Calipers, Gauges & Multimeters',
      ru: '4.3 Измерения: штангенциркуль, щуп, манометр и мультиметр',
    },
    objectives: [
      {
        uz: 'Shtangensirkul, mikrometr, qalinlik shupi, manometr va multimetr vazifalarini aytish',
        en: 'Explain vernier caliper, micrometer, feeler gauge, pressure gauge, and multimeter',
        ru: 'Различать штангенциркуль, микрометр, набор щупов, манометр и мультиметр',
      },
      {
        uz: 'Millimetr, bar va volt oʻlchov natijalarini ingliz tilida oʻqish',
        en: 'Read precision decimals ("zero point three five millimeters", "12.6 volts")',
        ru: 'Произносить десятичные значения измерений на английском языке',
      },
      {
        uz: '4-boʻlim loyihasini (Field Repair Tool Kit) yakunlash',
        en: 'Complete Unit 4 Project: Field Repair Kit Proposal',
        ru: 'Выполнить проект Раздела 4: Состав мобильного чемодана техника',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-4-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-4-3']?.videoId,
      captionsEn:
        'A vernier caliper measures shaft diameters, a feeler gauge checks valve clearance, a pressure gauge tests tires, and a multimeter reads 12-volt battery charge.',
      transcriptEn:
        'Guessing measurements ruins precision farm equipment. In the workshop, four instruments verify exact tolerances. A vernier caliper measures shaft diameter or bolt thickness to zero point zero five millimeters, while a micrometer goes even finer. A feeler gauge slides flat metal blades into narrow gaps to check engine valve clearance. A pressure gauge checks tire inflation in bar, and a digital multimeter verifies twelve point six volts across a healthy battery. Always record every measurement in your repair log.',
      transcriptTranslation: {
        uz: 'Taxminiy oʻlchash aniq texnikani ishdan chiqaradi. Ustaxonada toʻrtta asosiy oʻlchov asbobi bor: shtangensirkul val diametrini 0.05 mm aniqlikda, mikrometr esa yanada nozikroq oʻlchaydi. Qalinlik shupi klapan tirqishini, manometr shina bosimini barda, multimetr esa akkumulyatordagi 12.6 voltni tekshiradi.',
        en: 'Read precision dimensions with calipers, micrometers, feeler gauges, pressure gauges, and multimeters.',
        ru: 'Точные замеры предотвращают брак: штангенциркуль и микрометр проверяют диаметры, набор щупов — тепловые зазоры клапанов, манометр — давление, а мультиметр — напряжение АКБ (12,6 В).',
      },
      chapters: [
        { t: 0, label: { uz: 'Shtangensirkul va mikrometr', en: 'Caliper & Micrometer', ru: 'Штангенциркуль и микрометр' } },
        { t: 60, label: { uz: 'Shup va manometr', en: 'Feeler & Pressure Gauge', ru: 'Щупы и манометр' } },
        { t: 120, label: { uz: 'Multimetr va oʻnli kasrlar', en: 'Multimeter & Decimals', ru: 'Мультиметр и числа' } },
      ],
    },
    sections: [
      {
        id: 'sec-4-3-a',
        type: 'table',
        title: { uz: 'Oʻlchov asboblari jadvali', en: 'Measuring Instrument Selector', ru: 'Выбор измерительного прибора' },
        bodyEn:
          'Vernier Caliper -> bolt length, bore ID, shaft OD | Micrometer -> piston & bearing journal wear | Feeler Gauge -> valve & concave clearance | Pressure Gauge -> tire bar & oil pressure | Multimeter -> battery volts, fuse continuity.',
        explanation: {
          uz: 'Har bir oʻlchov asbobi qaysi nosozlik yoki parametr uchun qoʻllanilishini yodda tuting.',
          en: 'Match each diagnostic test to the right measuring tool.',
          ru: 'Соотнесите каждый параметр с нужным измерительным инструментом.',
        },
      },
    ],
    keyTermIds: ['v_caliper', 'v_micrometer', 'v_feeler_gauge', 'v_pressure_gauge', 'v_multimeter', 'v_fuse', 'v_volt', 'v_clearance', 'v_measure', 'v_accurate'],
    grammarFocus: {
      title: {
        uz: 'Oʻnli kasrlarni oʻqish ("point") va bogʻlanish feʼllari (need / must check)',
        en: 'Reading Decimals ("12.6 = twelve point six") + Precision Phrases',
        ru: 'Чтение десятичных дробей ("point") и оценочная лексика',
      },
      explanation: {
        uz: 'Ingliz tilida oʻnli nuqta "point" deb oʻqiladi va undan keyingi raqamlar alohida aytiladi: 0.35 mm = "zero point three five millimeters", 12.6 V = "twelve point six volts".',
        en: 'Pronounce "." as "point" and read each digit after the decimal separately.',
        ru: 'Десятичная точка читается как "point", а цифры после неё называются по одной.',
      },
      examples: [
        'The valve clearance measures zero point three five millimeters.',
        'A fully charged tractor battery shows twelve point six volts.',
        'Check rear tire pressure with a gauge: it should read one point six bar.',
      ],
    },
    quizId: 'quiz-4-3',
    taskIds: ['task-write-4-3', 'task-listen-4-3'],
    innovationTaskId: 'innov-u4-design',
    gameIds: ['game-crossword', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-4',
      title: {
        uz: '4-boʻlim loyihasi: Dala taʼmirlash chemodanini loyihalang',
        en: 'Unit 4 Project: Design an 8-Item Field Repair Kit',
        ru: 'Проект раздела 4: Состав мобильного набора для ремонта в поле',
      },
      description: {
        uz: 'Ustaxonadan uzoqda buzilgan texnikani tuzatish uchun eng zarur 8 ta asbob va oʻlchov qurilmasini tanlang.',
        en: 'Pick 8 hand and measuring tools for a field technician kit and justify each choice.',
        ru: 'Выберите 8 инструментов и измерительных приборов для выезда в поле и обоснуйте выбор.',
      },
      stepsEn: [
        'Select 5 hand tools and 3 measuring/diagnostic tools.',
        'Explain what each tool repairs or measures ("... is used to ...").',
        'Include 1 exact metric tolerance or safety tip.',
      ],
      templateEn:
        'Mobile Field Repair Kit (8 Items):\nHand Tools:\n1. ... — used to ...\nMeasuring Tools:\n6. ... — measures ...\nKey Safety / Tolerance Rule: ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: 'Multimetrda qarshilik (Ω) oʻlchashdan oldin zanjir tokdan uzilganligiga ishonch hosil qiling.',
      en: 'Always disconnect power before measuring resistance or continuity with a multimeter.',
      ru: 'Перед проверкой сопротивления или прозвонкой цепи обязательно снимите питание.',
    },
  },
];
