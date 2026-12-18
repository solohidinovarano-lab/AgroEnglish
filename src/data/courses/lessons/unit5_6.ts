import { VIDEO_CATALOG } from '@/src/data/videoCatalog';
import type { Lesson } from '@/src/types';

export const LESSONS_UNIT_5_6: Lesson[] = [
  {
    id: 'lesson-5-1',
    unitId: 'unit-5',
    order: 1,
    level: 'B1',
    title: {
      uz: '5.1 Kunlik va mavsumiy texnik xizmat (TXK)',
      en: '5.1 Daily & Scheduled Maintenance Intervals',
      ru: '5.1 Ежедневное и плановое техническое обслуживание (ТО)',
    },
    objectives: [
      {
        uz: '10, 50, 250 va 1000 moto-soatlik TXK jadvallarini ingliz tilida tushunish',
        en: 'Interpret 10-, 50-, 250-, and 1,000-engine-hour maintenance schedules',
        ru: 'Работать с регламентами ТО на 10, 50, 250 и 1000 моточасов',
      },
      {
        uz: 'Moy toʻkish, toʻldirish, havoni chiqarish va kalibrlash feʼllarini qoʻllash',
        en: 'Use workshop verbs: drain, flush, top up, bleed, lubricate, and calibrate',
        ru: 'Применять глаголы обслуживания: drain, flush, top up, bleed, lubricate, calibrate',
      },
      {
        uz: 'Present Perfect (has just checked / has not been greased yet) bilan bajarilgan ishlarni aytish',
        en: 'Report completed service actions using Present Perfect (has/have + past participle)',
        ru: 'Сообщать о выполненных работах ТО в Present Perfect',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-5-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-5-1']?.videoId,
      captionsEn:
        'Preventive maintenance follows engine hours: lubricate fittings every 10 hours, clean separators every 50 hours, and replace engine oil every 250 hours.',
      transcriptEn:
        'Preventive maintenance stops expensive field breakdowns before they happen. Operators track engine hours on the dashboard meter rather than calendar days alone. Every ten hours, we grease hitch pins and top up coolant if needed. Every fifty hours, we drain water from the fuel filter separator and clean battery terminals. At two hundred fifty hours, mechanics drain warm engine oil, spin on a new oil filter, and bleed trapped air from fuel lines after changing cartridges.',
      transcriptTranslation: {
        uz: 'Rejali texnik xizmat qimmatbaho dala buzilishlarining oldini oladi. Operatorlar vaqtni moto-soat hisoblagichidan kuzatadi. Har 10 soatda sharnirlar moylanadi, har 50 soatda yonilgʻi filtridan suv toʻkiladi, har 250 soatda esa iliq dvigatel moyi va moy filtri almashtiriladi.',
        en: 'Follow engine-hour intervals from daily greasing to 250-hour oil and filter service.',
        ru: 'Плановое ТО ведётся по счётчику моточасов: каждые 10 ч — шприцевание и проверка уровней, каждые 50 ч — слив отстоя фильтра, каждые 250 ч — замена масла и масляного фильтра.',
      },
      chapters: [
        { t: 0, label: { uz: 'Moto-soatlar hisobi', en: 'Tracking Engine Hours', ru: 'Учёт моточасов' } },
        { t: 60, label: { uz: '10 va 50 soatlik ishlar', en: '10 & 50 Hour Service', ru: 'ТО-10 и ТО-50' } },
        { t: 130, label: { uz: '250 soatlik moylash', en: '250 Hour Oil Change', ru: 'ТО-250' } },
      ],
    },
    sections: [
      {
        id: 'sec-5-1-a',
        type: 'table',
        title: { uz: 'Moto-soatlar boʻyicha TXK jadvali', en: 'Standard Tractor Service Schedule', ru: 'График обслуживания трактора' },
        bodyEn:
          'Every 10 hrs -> check oil dipstick, grease loader & hitch fittings | Every 50 hrs -> drain water from fuel separator, check tire pressure | Every 250 hrs -> drain oil, replace oil & fuel filters | Every 1,000 hrs -> flush cooling system, inspect valve clearance.',
        explanation: {
          uz: 'Har bir intervalga mos texnik harakatlarni feʼl-ot juftligi sifatida yodlang.',
          en: 'Learn the exact maintenance verbs paired with each engine-hour milestone.',
          ru: 'Запомните типовые операции для каждого интервала моточасов.',
        },
      },
    ],
    keyTermIds: ['v_maintenance', 'v_lubrication', 'v_grease', 'v_drain', 'v_top_up', 'v_flush', 'v_bleed', 'v_calibrate', 'v_engine_hours', 'v_replace'],
    grammarFocus: {
      title: {
        uz: 'Present Perfect (has / have + V3) tugallangan xizmat ishlari uchun',
        en: 'Present Perfect (has/have + past participle) with already / yet',
        ru: 'Present Perfect с already / yet для отчётов о выполненном ТО',
      },
      explanation: {
        uz: 'Hozirgina bajarilgan yoki smena natijasi koʻrinib turgan xizmat ishlarida Present Perfect qoʻllanadi: "We have already drained the oil filter." "The mechanic has not greased the PTO yet."',
        en: 'Use Present Perfect with "already", "just", and "yet" to update a service log with current work status.',
        ru: 'Используйте Present Perfect с already, just и yet для фиксации выполненных и оставшихся пунктов ТО.',
      },
      examples: [
        'Azizbek has already checked the radiator coolant and air filter.',
        'Have you drained water from the fuel separator yet?',
        'We have just replaced the clogged hydraulic return filter.',
      ],
    },
    quizId: 'quiz-5-1',
    taskIds: ['task-listen-5-1', 'task-read-5-1'],
    innovationTaskId: 'innov-u5-problem',
    gameIds: ['game-fix-tractor', 'game-machine-match'],
    professionalNote: {
      uz: 'Dvigatel moyini issiqroq (iliq) holatda toʻkish quyqa va choʻkindilarning toʻliq chiqishini taʼminlaydi.',
      en: 'Always drain engine oil while warm so suspended soot drains cleanly.',
      ru: 'Сливайте масло на прогретом двигателе — взвесь и отложения выходят полностью.',
    },
  },
  {
    id: 'lesson-5-2',
    unitId: 'unit-5',
    order: 2,
    level: 'B1',
    title: {
      uz: '5.2 Nosozlik alomatlari va tizimli diagnostika',
      en: '5.2 Diagnosing Symptoms & Fault Isolation',
      ru: '5.2 Диагностика неисправностей по симптомам',
    },
    objectives: [
      {
        uz: 'Tiqilgan filtr, yeyilgan tasma, boʻsh klemma va tutun rangini ingliz tilida tasvirlash',
        en: 'Describe clogged filters, worn belts, loose terminals, and smoke symptoms',
        ru: 'Описывать симптомы: засор, износ, люфт, падение давления, дымность',
      },
      {
        uz: 'Sabab va yechimni bogʻlash (might be, could be caused by, looks worn)',
        en: 'Express probable causes with modal deduction (could be, might have, appears to)',
        ru: 'Выражать вероятные причины с модальными глаголами (might, could, must)',
      },
      {
        uz: 'Traktor oʻt olmasligi yoki qizishi boʻyicha diagnostik suhbat olib borish',
        en: 'Conduct a structured diagnostic troubleshooting conversation',
        ru: 'Проводить пошаговую диагностическую беседу в сервисе',
      },
    ],
    estimatedMinutes: 18,
    video: {
      provider: VIDEO_CATALOG['lesson-5-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-5-2']?.videoId,
      captionsEn:
        'Match each symptom to its likely fault: black smoke points to a clogged air filter; weak starter clicks often point to a loose battery terminal.',
      transcriptEn:
        'Skilled mechanics never replace expensive parts randomly—they read symptoms first. If a diesel tractor blows thick black smoke and loses pulling power under load, the air filter might be clogged or a fuel injector could be dripping. If the starter motor only clicks weakly at six in the morning, check for loose or corroded battery cables before blaming the starter. And if hydraulic arms chatter slowly, the reservoir fluid might be low or the suction strainer could be partly blocked.',
      transcriptTranslation: {
        uz: 'Malakali mexanik qimmat qismlarni taxminan almashtirmaydi — avval alomatlarni oʻqiydi. Agar yuklama ostida qora tutun chiqsa va tortish kuchi tushsa, havo filtri tiqilgan yoki forsunka tomchilayotgan boʻlishi mumkin. Ertalab starter faqat zaif chertsa, avval akkumulyator klemmasini tekshiring.',
        en: 'Link black smoke, weak cranking, or jerky hydraulics to likely root causes.',
        ru: 'Грамотный механик ищет причину по симптомам: чёрный дым указывает на засор воздушного фильтра или форсунку, щелчки стартера — на слабую клемму АКБ, рывки гидравлики — на нехватку масла или подсос воздуха.',
      },
      chapters: [
        { t: 0, label: { uz: 'Tutun va quvvat pasayishi', en: 'Smoke & Power Loss', ru: 'Дым и потеря тяги' } },
        { t: 65, label: { uz: 'Oʻt olmaslik diagnostikasi', en: 'No-Crank Checks', ru: 'Проблемы запуска' } },
        { t: 130, label: { uz: 'Gidravlika silkinishi', en: 'Hydraulic Chatter', ru: 'Сбои гидравлики' } },
      ],
    },
    sections: [
      {
        id: 'sec-5-2-a',
        type: 'dialogue',
        title: { uz: 'Usta va operator diagnostikasi', en: 'Troubleshooting Call', ru: 'Разговор по неисправности' },
        bodyEn:
          'Operator: "Our tractor cranks slowly and stops before firing."\nMechanic: "Measure battery voltage with a multimeter first. It might be discharged or have loose corroded clamps. If voltage stays at 12.6 volts, check the fuel filter for air locks or wax in winter."',
        explanation: {
          uz: 'Ehtimoliy sabablarni aytishda "might be / could be" modal konstruksiyalaridan foydalaning.',
          en: 'Notice how hypothesis modals guide step-by-step elimination.',
          ru: 'Обратите внимание, как might be и could направляют пошаговую проверку.',
        },
      },
    ],
    keyTermIds: ['v_diagnose', 'v_symptom', 'v_clogged', 'v_worn', 'v_loose', 'v_breakdown', 'v_repair', 'v_spare_part', 'v_overhaul', 'v_align'],
    grammarFocus: {
      title: {
        uz: 'Taxmin modallari (might / may / could / must be) + Past Simple (voqea bayoni)',
        en: 'Modals of Deduction (might be, could be caused by) + Past Simple',
        ru: 'Модальные глаголы предположения (might / could / must) + Past Simple',
      },
      explanation: {
        uz: 'Nosozlik sababini taxmin qilishda "might be" / "could be" (boʻlishi mumkin), aniq ishonchda "must be" (shubhasiz) ishlatiladi. Muammo qachon boshlanganini aytishda Past Simple keladi ("Yesterday the pump stopped").',
        en: 'Use "might/could be" for possible causes, "must be" when evidence is certain, and Past Simple for when the fault occurred.',
        ru: 'Для версий причины используйте might/could be, для очевидного вывода — must be, а для момента поломки — Past Simple.',
      },
      examples: [
        'The loss of power could be caused by a clogged fuel filter.',
        'The alternator belt looks cracked and worn; it must be replaced today.',
        'Last afternoon the engine overheated because chaff blocked the radiator.',
      ],
    },
    quizId: 'quiz-5-2',
    taskIds: ['task-speak-5-2', 'task-listen-5-2'],
    innovationTaskId: 'innov-u5-problem',
    gameIds: ['game-fix-tractor', 'game-quiz-duel'],
    professionalNote: {
      uz: 'Har doim eng arzon va oson tekshiruvdan boshlang: sugʻurta (fuse), klemma, moy darajasi, havo filtri.',
      en: 'Test simple, low-cost items first—fuses, clamps, fluid levels, and filters.',
      ru: 'Всегда начинайте диагностику с простых узлов: предохранители, клеммы, уровни, фильтры.',
    },
  },
  {
    id: 'lesson-5-3',
    unitId: 'unit-5',
    order: 3,
    level: 'B1',
    title: {
      uz: '5.3 Xizmat jurnali va nosozlik hisobotini yozish',
      en: '5.3 Writing Clear Repair Logs & Fault Reports',
      ru: '5.3 Ведение журнала ТО и отчётов о неисправностях',
    },
    objectives: [
      {
        uz: 'Alomat — Tekshiruv — Harakat (Symptom-Inspection-Action) tizimida hisobot yozish',
        en: 'Structure professional fault reports into Symptom, Inspection, and Action',
        ru: 'Структурировать отчёт по схеме: Симптом — Осмотр — Действие',
      },
      {
        uz: 'Bogʻlovchi soʻzlardan (because, therefore, however, as a result) toʻgʻri foydalanish',
        en: 'Connect cause and repair action using because, therefore, and however',
        ru: 'Связывать причину и решение союзами because, therefore, however',
      },
      {
        uz: '5-boʻlim loyihasini (Diagnostic Service Report) yakunlash',
        en: 'Complete Unit 5 Project: Tractor Diagnostic Service Report',
        ru: 'Выполнить проект Раздела 5: Сервисный отчёт о диагностике',
      },
    ],
    estimatedMinutes: 18,
    video: {
      provider: VIDEO_CATALOG['lesson-5-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-5-3']?.videoId,
      captionsEn:
        'A clear repair log lists machine ID, engine hours, observed symptom, inspection measurement, and parts replaced.',
      transcriptEn:
        'Writing clear service reports protects both the farm fleet and the machine warranty. Every workshop log should record five pieces of data: machine serial number, current engine hours, exact operator symptom, workshop inspection measurements, and parts replaced. Notice how crisp technical English avoids long stories: "Symptom: Slow hydraulic lift. Inspection: Reservoir oil low; pinhole leak found on coupler hose. Action: Replaced rear hose, refilled fluid, tested lift at 190 bar."',
      transcriptTranslation: {
        uz: 'Aniq xizmat hisoboti texnika parkini va kafolatni himoya qiladi. Har bir yozuvda seriya raqami, moto-soatlar, alomat, tekshiruv oʻlchovi va almashtirilgan qism boʻlishi kerak. Qisqa va aniq yozing: Symptom — Inspection — Action.',
        en: 'Keep maintenance records accurate with Symptom, Inspection, Action, and part numbers.',
        ru: 'Чёткий журнал ремонта защищает гарантию. Фиксируйте серийный номер, моточасы, симптом, результаты замеров и выполненный ремонт по схеме Symptom — Inspection — Action.',
      },
      chapters: [
        { t: 0, label: { uz: 'Kafolat va jurnal', en: 'Why Logs Matter', ru: 'Зачем нужен журнал' } },
        { t: 60, label: { uz: '3 bosqichli hisobot', en: 'Symptom-Check-Action', ru: 'Структура отчёта' } },
        { t: 120, label: { uz: 'Bogʻlovchi soʻzlar', en: 'Cause & Result Words', ru: 'Логические связки' } },
      ],
    },
    sections: [
      {
        id: 'sec-5-3-a',
        type: 'example',
        title: { uz: 'Namuna: Rasmiy ustaxona hisoboti', en: 'Model Fault Report Card', ru: 'Образец отчёта о поломке' },
        bodyEn:
          'Unit: Tractor T-110 (2,480 hrs) | Symptom: Engine overheated during afternoon harrowing. | Inspection: Radiator core packed with dry chaff; coolant level normal; belt tension good. | Action: Cleaned radiator fins with compressed air and fitted a fine outer mesh screen. Tested for 30 minutes at normal 85°C.',
        explanation: {
          uz: 'Qisqa feʼllar (Cleaned, Fitted, Tested) hisobotni tez oʻqiladigan qiladi.',
          en: 'Past Simple action verbs summarize repairs clearly for future mechanics.',
          ru: 'Глаголы в Past Simple кратко и чётко фиксируют выполненный ремонт.',
        },
      },
    ],
    keyTermIds: ['v_checklist', 'v_report', 'v_record', 'v_downtime', 'v_manual', 'v_warranty', 'v_serial_number', 'v_inspect', 'v_recommend', 'v_reliable'],
    grammarFocus: {
      title: {
        uz: 'Sabab-natija bogʻlovchilari (because, so, therefore, however)',
        en: 'Cause & Result Connectors (because, therefore, as a result, however)',
        ru: 'Союзы причины и следствия (because, therefore, however)',
      },
      explanation: {
        uz: '"because" sababni kiritadi, "therefore / as a result" natijani bildiradi, "however" esa qarama-qarshi holatni kiritadi (lekin / biroq).',
        en: 'Use "because" before causes, "therefore / so" before repair outcomes, and "however" to note contrasting findings.',
        ru: 'Ставьте because перед причиной, therefore/so перед выводом и however перед противопоставлением.',
      },
      examples: [
        'The fuel pump lost prime because a rubber seal was cracked.',
        'The air filter was clogged; therefore, we installed a new cartridge.',
        'The battery tested at 12.6 volts; however, the negative clamp was loose.',
      ],
    },
    quizId: 'quiz-5-3',
    taskIds: ['task-write-5-3', 'task-read-5-3'],
    innovationTaskId: 'innov-u5-problem',
    gameIds: ['game-sentence-builder', 'game-crossword'],
    projectBrief: {
      id: 'proj-unit-5',
      title: {
        uz: '5-boʻlim loyihasi: Nosozlik diagnostikasi va taʼmirlash hisoboti',
        en: 'Unit 5 Project: Tractor Fault & Repair Report',
        ru: 'Проект раздела 5: Сервисный отчёт о неисправности',
      },
      description: {
        uz: 'Traktor yoki kombayn boʻyicha 60–90 soʻzli rasmiy Symptom-Inspection-Action hisobotini yozing.',
        en: 'Draft a 60–90 word diagnostic fault report for a farm tractor or combine.',
        ru: 'Составьте отчёт о неисправности (60–90 слов) по схеме Симптом — Проверка — Действие.',
      },
      stepsEn: [
        'State Machine Model, Engine Hours, and Operator Symptom.',
        'Include 2 inspection checks using measuring tools (multimeter, gauge, dipstick).',
        'Finish with the repair action using "because" or "therefore".',
      ],
      templateEn:
        'Machine & Engine Hours: ...\nSymptom: ...\nInspection Findings: ...\nCause & Action Taken: ... because/therefore ...\nStatus After Test: ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: 'Har bir kafolat daʼvosida sana, moto-soat va rasmiy artkul (part number) koʻrsatilishi shart.',
      en: 'Always record date, engine hours, and OEM part numbers on warranty claims.',
      ru: 'Для гарантийного случая обязательно фиксируйте дату, моточасы и артикул детали.',
    },
  },
  // UNIT 6
  {
    id: 'lesson-6-1',
    unitId: 'unit-6',
    order: 1,
    level: 'B1',
    title: {
      uz: '6.1 Shaxsiy himoya vositalari (SHHV / PPE) va kabina xavfsizligi',
      en: '6.1 Personal Protective Equipment (PPE) & Cab Safety',
      ru: '6.1 Средства индивидуальной защиты (СИЗ) и безопасность в кабине',
    },
    objectives: [
      {
        uz: 'Koʻzoynak, quloqchin, qoʻlqop, poʻlat burunli etik va nimchani toʻgʻri tanlash',
        en: 'Identify goggles, ear protection, work gloves, steel-toe boots, and high-vis vests',
        ru: 'Называть защитные очки, наушники, перчатки, спецобувь и сигнальный жилет',
      },
      {
        uz: 'ROPS karkasi va xavfsizlik kamarining hayotni saqlash rolini tushuntirish',
        en: 'Explain why ROPS frames and seat belts must always be paired together',
        ru: 'Объяснять обязательность совместного использования ROPS и ремня безопасности',
      },
      {
        uz: 'Majburiyat va taqiqlarni must / mustnʼt / have to bilan ifodalash',
        en: 'State mandatory workshop rules with must, must not, and have to',
        ru: 'Выражать обязательные правила и запреты через must / mustnʼt / have to',
      },
    ],
    estimatedMinutes: 15,
    video: {
      provider: VIDEO_CATALOG['lesson-6-1']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-6-1']?.videoId,
      captionsEn:
        'Wear goggles when grinding, ear protection near loud engines, steel-toe boots in the workshop, and always buckle your seat belt inside a ROPS cab.',
      transcriptEn:
        'Agricultural workshops combine heavy steel, sharp blades, and high noise. Matching the right Personal Protective Equipment to each job keeps mechanics safe. Wear safety goggles whenever grinding, drilling, or blowing chaff with compressed air. Put on ear protection when running loud harvest machinery, and wear steel-toe safety boots to protect feet from falling parts. Inside a tractor fitted with ROPS, you must always buckle your seat belt—without the belt, a rollover can throw the driver out of the protective frame.',
      transcriptTranslation: {
        uz: 'Qishloq xoʻjaligi ustaxonalarida ogʻir metall va kuchli shovqin mavjud. Har bir ish uchun mos SHHV tanlash zarur: bolgarka yoki siqilgan havo bilan ishlaganda himoya koʻzoynagi, baland shovqinda quloqchin, ustaxonada poʻlat burunli etik kiying. ROPS kabinasida esa doimo xavfsizlik kamarini taqing!',
        en: 'Pair workshop PPE (goggles, ear protection, boots, high-vis) with ROPS seat-belt rules.',
        ru: 'Правильный подбор СИЗ спасает здоровье: очки при шлифовке и продувке, наушники при высоком шуме, ботинки со стальным подноском в боксе, сигнальный жилет и пристёгнутый ремень безопасности в кабине с ROPS.',
      },
      chapters: [
        { t: 0, label: { uz: 'Ustaxona SHHV turlari', en: 'Core PPE Gear', ru: 'Основные СИЗ' } },
        { t: 55, label: { uz: 'ROPS va xavfsizlik kamari', en: 'ROPS & Seat Belts', ru: 'ROPS и ремень' } },
        { t: 115, label: { uz: 'Must va Mustnʼt qoidalari', en: 'Safety Modals', ru: 'Модальные глаголы' } },
      ],
    },
    sections: [
      {
        id: 'sec-6-1-a',
        type: 'safety',
        title: { uz: 'Aylanuvchi detal oldida qoʻlqop qoidasi', en: 'PPE Match: Gloves vs Spinning Drills', ru: 'Перчатки и вращающиеся узлы' },
        bodyEn:
          'Wear chemical-resistant gloves when mixing crop protection sprays, and leather gloves when handling hot parts or sharp ploughshares. However, NEVER wear loose cloth gloves next to a spinning drill chuck or lathe!',
        explanation: {
          uz: 'Purkash va ogʻir metallda qoʻlqop kiyiladi, ammo parmalash stanogi kabi aylanuvchi uskunada keng qoʻlqop oʻralib qolish xavfini tugʻdiradi.',
          en: 'Know both when gloves protect you and when spinning tools require bare fitted hands.',
          ru: 'Помните: перчатки защищают от химии и острых кромок, но опасны у открытого сверлильного патрона.',
        },
      },
    ],
    keyTermIds: ['v_ppe', 'v_goggles', 'v_ear_protection', 'v_gloves', 'v_safety_boots', 'v_high_vis', 'v_rops', 'v_seat_belt', 'v_first_aid', 'v_protect'],
    grammarFocus: {
      title: {
        uz: 'Majburiyat va qatʼiy taqiq (must / mustnʼt / have to / donʼt have to)',
        en: 'Modals of Obligation & Prohibition (must, mustnʼt, have to)',
        ru: 'Модальные глаголы долженствования и запрета (must, mustnʼt, have to)',
      },
      explanation: {
        uz: '"must" — majburiy qoida, "mustnʼt (must not)" — qatʼiy taqiq! Eʼtibor bering: "donʼt have to" taqiq emas, "shart emas" degan maʼnoni bildiradi.',
        en: 'Use "must" for safety rules, "must not / mustnʼt" for strict bans, and "do not have to" when an action is optional.',
        ru: 'Must обозначает строгую обязанность, mustnʼt — категорический запрет, а donʼt have to — отсутствие необходимости.',
      },
      examples: [
        'Operators must buckle their seat belt inside a ROPS tractor.',
        'You must not wear loose sleeves near spinning shafts.',
        'Mechanics have to wear safety goggles while grinding steel.',
      ],
    },
    quizId: 'quiz-6-1',
    taskIds: ['task-listen-6-1', 'task-speak-6-1'],
    innovationTaskId: 'innov-u6-case',
    gameIds: ['game-safety-detective', 'game-machine-match'],
    professionalNote: {
      uz: 'Oʻzbekiston qishloq xoʻjaligi standartlarida ROPS agʻdarilishdan himoya karkasi bilan kamarsiz ishlash qatʼiyan man etiladi.',
      en: 'ROPS only protects the operator if the seat belt holds them inside the safety zone.',
      ru: 'Каркас ROPS спасает жизнь только при пристёгнутом ремне безопасности.',
    },
  },
  {
    id: 'lesson-6-2',
    unitId: 'unit-6',
    order: 2,
    level: 'B1',
    title: {
      uz: '6.2 Ogohlantirish belgilari, Lockout/Tagout va yongʻin xavfsizligi',
      en: '6.2 Warning Signs, Lockout/Tagout & Workshop Fire Safety',
      ru: '6.2 Предупреждающие знаки, блокировка LOTO и пожаробезопасность',
    },
    objectives: [
      {
        uz: 'DANGER, WARNING va CAUTION belgilarining daraja farqini ajratish',
        en: 'Distinguish DANGER, WARNING, and CAUTION machine safety decals',
        ru: 'Различать уровни знаков DANGER, WARNING и CAUTION на технике',
      },
      {
        uz: 'Lockout/Tagout (kalitni olish va belgi osish) hamda uchqun nazoratini tushuntirish',
        en: 'Explain Lockout/Tagout (LOTO), ventilation, spill control, and fire extinguishers',
        ru: 'Объяснять процедуру LOTO, вентиляцию и правила тушения возгораний',
      },
      {
        uz: 'Passive Voice (must be locked out, should be stored) bilan xavfsizlik qoidasi yozish',
        en: 'Write safety signs in modal passive ("must be disconnected", "cannot be opened")',
        ru: 'Формулировать правила безопасности в страдательном залоге с модальными глаголами',
      },
    ],
    estimatedMinutes: 16,
    video: {
      provider: VIDEO_CATALOG['lesson-6-2']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-6-2']?.videoId,
      captionsEn:
        'Lockout/Tagout keeps engines off while mechanics work inside headers. Know DANGER, WARNING, and CAUTION decals and keep fire extinguishers accessible.',
      transcriptEn:
        'Machine warning decals use three standard signal words. CAUTION marks minor injury risks, WARNING marks serious injury hazards, and DANGER warns of immediate death if ignored. Before clearing a jammed combine header or baler, always apply Lockout/Tagout: shut off the engine, remove the ignition key, attach a warning tag to the steering wheel, and drop header cylinder safety locks. Inside closed garages, run exhaust ventilation hoses, clean oil spills immediately, and never weld near flammable fuel tanks.',
      transcriptTranslation: {
        uz: 'Texnikadagi ogohlantirish belgilari uch darajada boʻladi: CAUTION — yengil shikastlanish xavfi, WARNING — jiddiy xavf, DANGER — hayot uchun bevosita xavf. Kombayn jatkasi tiqilib qolganda tozalashdan oldin Lockout/Tagout qoʻllang: dvigatelni oʻchiring, kalitni chiqarib oling va rulga ogohlantirish yorligʻini iling.',
        en: 'Master machine hazard levels, LOTO key removal, exhaust ventilation, and fire prevention.',
        ru: 'Сигнальные надписи делятся на CAUTION (осторожно), WARNING (предупреждение) и DANGER (смертельная опасность). Перед прочисткой жатки снимите ключ зажигания и повесьте бирку LOTO.',
      },
      chapters: [
        { t: 0, label: { uz: 'Belgi darajalari', en: 'Danger / Warning / Caution', ru: 'Уровни знаков' } },
        { t: 60, label: { uz: 'Lockout / Tagout', en: 'LOTO Procedure', ru: 'Процедура LOTO' } },
        { t: 120, label: { uz: 'Yongʻin va shamollatish', en: 'Spills & Fire Safety', ru: 'Пожарная защита' } },
      ],
    },
    sections: [
      {
        id: 'sec-6-2-a',
        type: 'table',
        title: { uz: 'Xavf belgilari iyerarxiyasi', en: 'Three Safety Decal Levels', ru: 'Иерархия предупреждающих табличек' },
        bodyEn:
          'DANGER (Red) -> Immediate risk of death or severe injury (e.g., Rotating PTO shaft / Electrocution) | WARNING (Orange) -> Could cause serious injury (e.g., High-pressure fluid / Crush zone under loader) | CAUTION (Yellow) -> Minor injury or equipment damage (e.g., Hot exhaust / Read manual).',
        explanation: {
          uz: 'Xalqaro ISO va ANSI standartlarida rang va soʻz birgalikda xavf darajasini koʻrsatadi.',
          en: 'Colors and signal words standardize safety across all global farm brands.',
          ru: 'Цвета и сигнальные слова едины для техники всех мировых брендов.',
        },
      },
    ],
    keyTermIds: ['v_warning_sign', 'v_hazard', 'v_lockout', 'v_fire_extinguisher', 'v_ventilation', 'v_spill', 'v_flammable', 'v_support_stand', 'v_emergency_stop', 'v_crush'],
    grammarFocus: {
      title: {
        uz: 'Modal feʼlli majhul nisbat (must be + V3 / should be + V3)',
        en: 'Modal Passive (must be removed, should be stored)',
        ru: 'Страдательный залог с модальными глаголами',
      },
      explanation: {
        uz: 'Ogohlantirish yorliqlarida bajaruvchi shaxs muhim boʻlmaganda "must/should + be + V3" qoʻllanadi: "The key must be removed before repair."',
        en: 'Use modal passive to write concise signs and workshop regulations.',
        ru: 'Модальный пассив идеально подходит для инструкций и табличек безопасности.',
      },
      examples: [
        'The ignition key must be removed before clearing a blocked auger.',
        'Flammable fuels must be stored away from welding sparks.',
        'Oil spills should be cleaned with absorbent powder immediately.',
      ],
    },
    quizId: 'quiz-6-2',
    taskIds: ['task-read-6-2', 'task-write-6-2'],
    innovationTaskId: 'innov-u6-case',
    gameIds: ['game-safety-detective', 'game-word-rocket'],
    professionalNote: {
      uz: 'Dala yigʻimida kombayn ustida kamida ikkita tekshirilgan kukunli oʻt oʻchirgich va birinchi yordam qutisi boʻlishi shart.',
      en: 'Keep inspected ABC dry-powder fire extinguishers mounted on every combine.',
      ru: 'На каждом комбайне обязательно наличие двух исправных порошковых огнетушителей.',
    },
  },
  {
    id: 'lesson-6-3',
    unitId: 'unit-6',
    order: 3,
    level: 'B1',
    title: {
      uz: '6.3 QQV (PTO) oʻralishi, qiyalik va koʻrinmas zonalar',
      en: '6.3 PTO Entanglement, Slope Stability & Blind Spots',
      ru: '6.3 Защита от ВОМ, работа на склонах и слепые зоны',
    },
    objectives: [
      {
        uz: 'QQV aylanish tezligidagi oʻralish xavfi va koʻrinmas zonalarni tushuntirish',
        en: 'Explain PTO entanglement speeds, machine blind spots, and crush zones',
        ru: 'Объяснять опасность захвата ВОМ, слепые зоны и зоны защемления',
      },
      {
        uz: 'Qiyaliklarda yuk bilan pastga tushish va tormoz qoidalarini bayon qilish',
        en: 'Describe low-gear slope braking and trailer load balance rules',
        ru: 'Описывать правила движения на склонах с гружёным прицепом',
      },
      {
        uz: '6-boʻlim loyihasini (Safety Inspection Checklist) yakunlash',
        en: 'Complete Unit 6 Project: Workshop & Field Safety Protocol',
        ru: 'Выполнить проект Раздела 6: Протокол техники безопасности',
      },
    ],
    estimatedMinutes: 17,
    video: {
      provider: VIDEO_CATALOG['lesson-6-3']?.provider ?? 'none',
      videoId: VIDEO_CATALOG['lesson-6-3']?.videoId,
      captionsEn:
        'A 540-RPM PTO shaft turns nine times every second—never step over a rotating shaft, and keep low gear when descending slopes.',
      transcriptEn:
        'Some farm hazards strike in less than one second. At five hundred forty RPM, a PTO shaft rotates nine times per second—faster than human reaction time. Never step over a spinning PTO shaft, and replace cracked plastic shields immediately. On hillsides, keep implements low for a stable center of gravity, engage low gear before descending a steep slope, and never carry passengers on tractor steps or mudguards. Finally, remember large combines have wide rear blind spots: always use mirrors, cameras, and hand signals.',
      transcriptTranslation: {
        uz: 'Baʼzi xavflar bir soniyadan kam vaqtda sodir boʻladi. Minutiga 540 aylanishda QQV soniyasiga 9 marta aylanadi — bu inson reaksiyasidan tezroq. Aylanayotgan val ustidan aslo hatlamang. Qiyalikda osma qurollarni pastroq tuting, past uzatmani oldindan ulang va zinapoyada yoʻlovchi olib yurmang.',
        en: 'Respect 9-rotations-per-second PTO speed, low-gear hill descent, and combine blind spots.',
        ru: 'При 540 об/мин вал совершает 9 оборотов в секунду — быстрее реакции человека. Не перешагивайте через работающий ВОМ, заранее включайте пониженную передачу перед спуском и контролируйте слепые зоны комбайна.',
      },
      chapters: [
        { t: 0, label: { uz: 'QQV tezligi va himoyasi', en: 'PTO Entanglement Math', ru: 'Скорость ВОМ' } },
        { t: 60, label: { uz: 'Qiyalik barqarorligi', en: 'Slope Stability', ru: 'Устойчивость на склоне' } },
        { t: 125, label: { uz: 'Koʻrinmas zonalar', en: 'Blind Spots & Signals', ru: 'Слепые зоны' } },
      ],
    },
    sections: [
      {
        id: 'sec-6-3-a',
        type: 'safety',
        title: { uz: 'Qiyalikda haydashning 4 oltin qoidasi', en: '4 Rules for Slopes & Heavy Trailers', ru: '4 правила работы на склонах' },
        bodyEn:
          '1. Widen wheel track and carry front weights if using heavy rear ploughs.\n2. Drive straight up or down steep slopes instead of turning sideways.\n3. Select low gear BEFORE starting down a hill—never coast in neutral!\n4. Connect trailer hydraulic or air brakes before leaving the yard.',
        explanation: {
          uz: 'Tepalikdan tushayotganda neytralga qoʻyish (nakat) tirkama traktorni agʻdarib yuborishiga sabab boʻlishi mumkin.',
          en: 'Engine braking in low gear prevents runaway trailers on damp slopes.',
          ru: 'Торможение двигателем на пониженной передаче предотвращает занос тяжёлого прицепа.',
        },
      },
    ],
    keyTermIds: ['v_entanglement', 'v_slope', 'v_blind_spot', 'v_safety_rule', 'v_guard', 'v_pto', 'v_crush', 'v_brake', 'v_trailer', 'v_prevent'],
    grammarFocus: {
      title: {
        uz: '1-shartli gap (First Conditional): Xavf oqibatlarini ogohlantirish',
        en: 'First Conditional (If + Present, will / can + verb) for Warnings',
        ru: 'Условные предложения 1-го типа для предупреждений об опасности',
      },
      explanation: {
        uz: 'Kelajakdagi ehtimoliy xavfni tushuntirish uchun "If + hozirgi zamon, will + feʼl" qoʻllanadi: "If you step over a spinning shaft, it will catch your clothing."',
        en: 'Use First Conditional to warn operators of real consequences when rules are broken.',
        ru: 'Для предупреждений о реальных последствиях нарушений используйте First Conditional.',
      },
      examples: [
        'If a PTO shield is missing, loose clothing can wrap around the shaft.',
        'If you shift to neutral downhill, the trailer will push the tractor.',
        'If mechanics attach support stands, the axle will remain secure.',
      ],
    },
    quizId: 'quiz-6-3',
    taskIds: ['task-speak-6-3', 'task-write-6-3'],
    innovationTaskId: 'innov-u6-case',
    gameIds: ['game-safety-detective', 'game-quiz-duel'],
    projectBrief: {
      id: 'proj-unit-6',
      title: {
        uz: '6-boʻlim loyihasi: 6 bandli Xavfsizlik Qoidanomasini tuzing',
        en: 'Unit 6 Project: 6-Rule Field & Garage Safety Protocol',
        ru: 'Проект раздела 6: Протокол безопасности на 6 пунктов',
      },
      description: {
        uz: 'QQV, qiyalik, gidravlika va SHHV boʻyicha must / mustnʼt hamda If-ogohlantirishlardan iborat xavfsizlik varaqasi yarating.',
        en: 'Write a 6-point safety briefing combining must/mustnʼt rules and First Conditional warnings.',
        ru: 'Создайте 6-пунктный инструктаж по технике безопасности с must/mustnʼt и предупреждениями.',
      },
      stepsEn: [
        'Include 2 PPE rules (must / have to).',
        'Include 2 strict prohibitions (must not / never) for PTO and hydraulics.',
        'Add 2 First Conditional consequences ("If you ..., ... will ...").',
      ],
      templateEn:
        'Farm Machinery Safety Protocol:\nPPE Rules:\n1. Operators must ...\n2. Mechanics have to ...\nProhibitions:\n3. You must not ...\n4. Never ...\nHazard Warnings:\n5. If ..., ... will ...\n6. If ..., ... can ...',
      rubricId: 'rubric-writing-tech',
    },
    professionalNote: {
      uz: 'Neytralda tepalikdan tushish (coasting) traktor haydovchiligida eng xavfli xatolardan biridir.',
      en: 'Coasting downhill in neutral or with the clutch pressed is strictly forbidden.',
      ru: 'Спуск на нейтрали или с выжатым сцеплением категорически запрещён.',
    },
  },
];
