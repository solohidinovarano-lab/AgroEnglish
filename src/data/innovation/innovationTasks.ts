import type { InnovationTask, Rubric } from '@/src/types';

export const RUBRICS: Rubric[] = [
  {
    id: 'rubric-innovation-core',
    title: {
      uz: 'Innovatsion yechim baholash mezoni',
      en: 'AgroTech Innovation Rubric',
      ru: 'Рубрика оценки инновационного задания',
    },
    criteria: [
      {
        id: 'crit-originality',
        label: { uz: 'Gʻoya yangiligi', en: 'Originality & Value', ru: 'Оригинальность идеи' },
        maxPoints: 25,
        descriptors: [
          { uz: 'Oddiy takrorlash', en: 'Basic restatement', ru: 'Базовое повторение' },
          { uz: 'Amaliy taklif bor', en: 'Practical improvement', ru: 'Практичное улучшение' },
          { uz: 'Aniq muammoni hal qiladi', en: 'Solves a clear farm problem', ru: 'Решает реальную задачу' },
          { uz: 'Juda ijodiy va asosli', en: 'Highly original and realistic', ru: 'Яркая и реалистичная идея' },
        ],
      },
      {
        id: 'crit-technical',
        label: { uz: 'Texnik aniqlik', en: 'Technical Accuracy', ru: 'Техническая точность' },
        maxPoints: 25,
        descriptors: [
          { uz: 'Atamalar kam', en: 'Few technical terms', ru: 'Мало терминов' },
          { uz: 'Asosiy qismlar toʻgʻri', en: 'Basic machine parts correct', ru: 'Основные узлы верны' },
          { uz: 'Tizim ishi asoslangan', en: 'Clear mechanism logic', ru: 'Понятная логика работы' },
          { uz: 'Xavfsizlik va samaradorlik hisobga olingan', en: 'Includes safety & efficiency', ru: 'Учтены безопасность и КПД' },
        ],
      },
      {
        id: 'crit-clarity',
        label: { uz: 'Fikr ravonligi', en: 'Clarity of Explanation', ru: 'Ясность изложения' },
        maxPoints: 25,
        descriptors: [
          { uz: 'Qisqa izoh', en: 'Very brief note', ru: 'Слишком кратко' },
          { uz: 'Asosiy fikr tushunarli', en: 'Main idea understandable', ru: 'Основная мысль ясна' },
          { uz: 'Mantiqiy ketma-ketlik', en: 'Well-structured steps', ru: 'Логичная структура' },
          { uz: 'Ishonarli taqdimot', en: 'Persuasive and clear', ru: 'Убедительно и чётко' },
        ],
      },
      {
        id: 'crit-language',
        label: { uz: 'Ingliz tili sifati', en: 'English Language Use', ru: 'Качество английского' },
        maxPoints: 25,
        descriptors: [
          { uz: 'Koʻp xatolar', en: 'Frequent grammar slips', ru: 'Частые ошибки' },
          { uz: 'A2 darajasida tushunarli', en: 'Understandable A2 English', ru: 'Понятный уровень A2' },
          { uz: 'Toʻgʻri atama va zamonlar', en: 'Good terms & grammar', ru: 'Хорошие термины и грамматика' },
          { uz: 'Ravon B1 texnik uslub', en: 'Confident B1 technical style', ru: 'Уверенный технический B1' },
        ],
      },
    ],
  },
  {
    id: 'rubric-writing-tech',
    title: {
      uz: 'Texnik yozuv baholash mezoni',
      en: 'Technical Writing Rubric',
      ru: 'Рубрика технического письма',
    },
    criteria: [
      {
        id: 'w-task',
        label: { uz: 'Vazifa toʻliqligi', en: 'Task Completion', ru: 'Полнота раскрытия' },
        maxPoints: 35,
        descriptors: [
          { uz: 'Qisman yozilgan', en: 'Partial draft', ru: 'Частичный черновик' },
          { uz: 'Asosiy talab bajarildi', en: 'Meets basic prompt', ru: 'Базовое соответствие' },
          { uz: 'Barcha punktlar yoritildi', en: 'Covers all required points', ru: 'Раскрыты все пункты' },
          { uz: 'Batafsil va aniq', en: 'Thorough and concise', ru: 'Подробно и чётко' },
        ],
      },
      {
        id: 'w-vocab',
        label: { uz: 'Texnik leksika', en: 'Technical Vocabulary', ru: 'Техническая лексика' },
        maxPoints: 35,
        descriptors: [
          { uz: 'Oddiy soʻzlar', en: 'Everyday words only', ru: 'Только бытовая лексика' },
          { uz: '2–3 ta atama', en: 'Uses 2-3 target terms', ru: '2–3 целевых термина' },
          { uz: 'Kamida 4 ta aniq atama', en: 'Uses 4+ accurate terms', ru: 'От 4 точных терминов' },
          { uz: 'Tabiiy birikmalar bilan', en: 'Natural engineering collocations', ru: 'Точные коллокации' },
        ],
      },
      {
        id: 'w-grammar',
        label: { uz: 'Grammatika va imlo', en: 'Grammar & Mechanics', ru: 'Грамматика и орфография' },
        maxPoints: 30,
        descriptors: [
          { uz: 'Tuzatish zarur', en: 'Needs proofreading', ru: 'Нужна правка' },
          { uz: 'Umuman tushunarli', en: 'Readable with minor slips', ru: 'Читаемо с мелкими недочётами' },
          { uz: 'Toʻgʻri tinish belgilari', en: 'Accurate punctuation & tense', ru: 'Верная пунктуация и время' },
          { uz: 'Xatosiz texnik matn', en: 'Clean professional sentences', ru: 'Грамотный технический текст' },
        ],
      },
    ],
  },
];

export const INNOVATION_TASKS: InnovationTask[] = [
  {
    id: 'innov-u1-scamper',
    type: 'scamper',
    level: 'A2',
    relatedLessonIds: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'SCAMPER: Oddiy plugni takomillashtiring',
      en: 'SCAMPER: Improve a Conventional Mouldboard Plough',
      ru: 'SCAMPER: Улучшите классический плуг',
    },
    scenarioEn:
      'Small farms often lose fuel when pulling a heavy steel plough through dry soil. Use SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse) to propose one practical engineering improvement.',
    scenarioTranslation: {
      uz: 'Kichik fermer xoʻjaliklari quruq tuproqda ogʻir poʻlat plugni tortishda koʻp yoqilgʻi sarflaydi. SCAMPER usulidan foydalanib, amaliy muhandislik taklifini bering.',
      en: 'Propose one practical way to make ploughing use less fuel or protect soil.',
      ru: 'Небольшие хозяйства тратят много топлива при вспашке сухой почвы. Предложите одно практическое инженерное улучшение с помощью SCAMPER.',
    },
    guidingQuestionsEn: [
      'Which SCAMPER step fits your idea best?',
      'What part of the plough will you change or combine?',
      'How does this save fuel, time, or soil moisture?',
    ],
    sentenceStartersEn: [
      'I choose the SCAMPER step: ...',
      'My idea is to combine/modify the plough with ...',
      'This helps the tractor because ...',
    ],
  },
  {
    id: 'innov-u2-whatif',
    type: 'what-if',
    level: 'A2',
    relatedLessonIds: ['lesson-2-1', 'lesson-2-2', 'lesson-2-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'What If: Issiqda dvigatel sovutish tizimi',
      en: 'What If: Designing a Dust-Proof Cooling System',
      ru: 'Что если: Защита системы охлаждения от пыли',
    },
    scenarioEn:
      'During summer harvest, chaff and dust block tractor radiator screens every two hours. Imagine what happens if a tractor engine has a self-cleaning cooling fan.',
    scenarioTranslation: {
      uz: 'Yozgi oʻrim paytida somon changi har ikki soatda radiator toʻrini toʻsib qoʻyadi. Oʻz-oʻzini tozalaydigan ventilyator boʻlsa nima boʻlishini tasavvur qiling.',
      en: 'Imagine a self-cleaning radiator fan for dusty summer harvests.',
      ru: 'Во время летней уборки полова и пыль забивают решётку радиатора каждые два часа. Опишите эффект самоочищающегося вентилятора.',
    },
    guidingQuestionsEn: [
      'What happens if the radiator gets blocked in 40°C weather?',
      'How would a reversing fan solve this problem?',
      'How much maintenance time could a driver save per week?',
    ],
    sentenceStartersEn: [
      'If the radiator gets blocked, the engine will ...',
      'If a tractor has a reversing fan, it can ...',
      'Drivers would save ...',
    ],
  },
  {
    id: 'innov-u3-improve',
    type: 'improve-machine',
    level: 'A2',
    relatedLessonIds: ['lesson-3-1', 'lesson-3-2', 'lesson-3-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'Mashinani yaxshilash: Tez ulanadigan gidro-mufta',
      en: 'Improve the Machine: Faster Hydraulic Quick-Couplers',
      ru: 'Улучшение узла: Быстросъёмные гидромуфты',
    },
    scenarioEn:
      'Mechanics sometimes spill hydraulic oil and struggle with stiff couplers when changing implements under pressure. Compare standard couplers with a lever-release quick coupler.',
    scenarioTranslation: {
      uz: 'Mexaniklar bosim ostida osma qurolni almashtirganda baʼzan gidromoy toʻkilib ketadi. Oddiy muftani dastakli tez-ulagich bilan taqqoslang.',
      en: 'Compare standard hydraulic couplers with pressure-release quick couplers.',
      ru: 'При смене орудий под давлением часто проливается масло. Сравните обычные муфты с быстроразъёмными.',
    },
    guidingQuestionsEn: [
      'Why is the new quick-coupler safer and cleaner than the old one?',
      'How is connecting a hose easier with a pressure-release lever?',
    ],
    sentenceStartersEn: [
      'A lever-release coupler is safer than a standard coupler because ...',
      'It reduces oil spills and makes attachment faster by ...',
    ],
  },
  {
    id: 'innov-u4-design',
    type: 'design-challenge',
    level: 'A2',
    relatedLessonIds: ['lesson-4-1', 'lesson-4-2', 'lesson-4-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'Dizayn topshirigʻi: Dala uchun ixcham asboblar aravachasi',
      en: 'Design Sprint: Mobile Field Repair Tool Kit',
      ru: 'Дизайн-спринт: Мобильный набор инструментов для поля',
    },
    scenarioEn:
      'When a seeder breaks down two kilometers from the workshop, the technician can carry only one compact case. Design the ideal 8-tool field repair kit.',
    scenarioTranslation: {
      uz: 'Seyalka ustaxonadan ikki kilometr uzoqlikda buzilib qolganda, texnik faqat bitta ixcham quti olib bora oladi. Ideal 8 ta asbobdan iborat toʻplamni loyihalang.',
      en: 'Select and justify the 8 most essential tools for remote field repairs.',
      ru: 'Когда сеялка ломается далеко от базы, техник берёт только один кейс. Спроектируйте идеальный набор из 8 инструментов.',
    },
    guidingQuestionsEn: [
      'Who is the user and what breakdowns happen most often in the field?',
      'Which 8 hand or measuring tools belong in your prototype kit?',
      'Why did you choose each tool?',
    ],
    sentenceStartersEn: [
      'For remote field repairs, a technician needs ...',
      'I included a torque wrench and feeler gauge because ...',
    ],
  },
  {
    id: 'innov-u5-problem',
    type: 'problem-solving',
    level: 'B1',
    relatedLessonIds: ['lesson-5-1', 'lesson-5-2', 'lesson-5-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'Muammo yechimi: Traktor ertalab oʻt olmayapti',
      en: 'Problem Solver: Tractor Will Not Start Before Morning Shift',
      ru: 'Решение проблемы: Трактор не заводится перед утренней сменой',
    },
    scenarioEn:
      'At 06:00 AM, the farm tractor starter clicks weakly and the engine fails to crank. Ten hectares of wheat must be sprayed before midday wind rises. Walk through a structured diagnosis.',
    scenarioTranslation: {
      uz: 'Ertalab soat 06:00 da traktor starteri zaif chertadi va dvigatel aylanmaydi. Shamol kuchaymasdan 10 gektar bugʻdoyga ishlov berish kerak. Bosqichma-bosqich diagnostika qiling.',
      en: 'Diagnose why the tractor will not crank and plan a safe, fast fix.',
      ru: 'В 06:00 стартер лишь слабо щёлкает, двигатель не проворачивается. Нужно срочно провести диагностику и план ремонта.',
    },
    guidingQuestionsEn: [
      'Define the exact symptom.',
      'List 3 possible technical causes (battery, terminals, starter, fuel).',
      'Choose the fastest safe test and explain your repair plan.',
    ],
    sentenceStartersEn: [
      'The main symptom is that ...',
      'Three possible causes are ...',
      'First, I will check the battery voltage and clean ...',
    ],
  },
  {
    id: 'innov-u6-case',
    type: 'case-study',
    level: 'B1',
    relatedLessonIds: ['lesson-6-1', 'lesson-6-2', 'lesson-6-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'Keys-stadi: Qiyalikda xavfsiz ishlash protokoli',
      en: 'Case Study: Preventing PTO and Slope Accidents',
      ru: 'Кейс: Предотвращение аварий с ВОМ и на склонах',
    },
    scenarioEn:
      'A new operator plans to pull a loaded trailer down a steep, damp farm track with an unshielded PTO shaft nearby. Identify two critical hazards and write a 3-point safety protocol.',
    scenarioTranslation: {
      uz: 'Yangi operator himoya gʻilofi yoʻq QQV yonida yuklangan tirkamani nam qiyalikdan olib tushmoqchi. Ikkita jiddiy xavfni aniqlang va 3 bandlik xavfsizlik protokolini yozing.',
      en: 'Identify two major safety hazards and write a clear 3-point safety rule.',
      ru: 'Молодой оператор собирается спускаться по влажному склону с прицепом и открытым кожухом ВОМ. Укажите две опасности и составьте протокол из 3 правил.',
    },
    guidingQuestionsEn: [
      'What could happen with the unshielded PTO shaft?',
      'Why is towing a heavy load downhill risky?',
      'Write three clear rules using must / mustnʼt.',
    ],
    sentenceStartersEn: [
      'Hazard 1: An unshielded PTO shaft can ...',
      'Operators must always ...',
      'Drivers must never ...',
    ],
  },
  {
    id: 'innov-u7-debate',
    type: 'debate',
    level: 'B1',
    relatedLessonIds: ['lesson-7-1', 'lesson-7-2', 'lesson-7-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: 'Munozara: Purkashda dronlarmi yoki traktor purkagichlarimi?',
      en: 'Engineering Debate: Agricultural Drones vs. Boom Sprayers',
      ru: 'Дебаты: Агродроны или прицепные/самоходные опрыскиватели?',
    },
    scenarioEn:
      'A farm cooperative must choose between buying a boom sprayer pulled by a tractor or two agricultural spraying drones. Present one argument for drones, one for boom sprayers, and your final recommendation.',
    scenarioTranslation: {
      uz: 'Fermer kooperativi traktor purkagichi yoki ikkita agrodron sotib olish oʻrtasida tanlov qilishi kerak. Har ikki tomon foydasiga bittadan dalil va yakuniy tavsiya bering.',
      en: 'Weigh the pros and cons of spraying drones versus tractor boom sprayers.',
      ru: 'Кооператив выбирает между тракторным опрыскивателем и двумя дронами. Приведите аргументы за оба варианта и итоговую рекомендацию.',
    },
    guidingQuestionsEn: [
      'When is a drone better (wet soil, small plots)?',
      'When is a boom sprayer better (large grain fields, tank capacity)?',
      'Which option fits a medium-sized farm best?',
    ],
    sentenceStartersEn: [
      'On one hand, spraying drones are better when ...',
      'On the other hand, tractor boom sprayers can ...',
      'In conclusion, I recommend ... because ...',
    ],
  },
  {
    id: 'innov-u8-pitch',
    type: 'pitch',
    level: 'B1',
    relatedLessonIds: ['lesson-8-1', 'lesson-8-2', 'lesson-8-3'],
    rubricId: 'rubric-innovation-core',
    title: {
      uz: '5 slaydli startap taqdimoti: Aqlli AgroTex yechimi',
      en: '5-Slide Pitch Builder: Smart Farming Innovation',
      ru: 'Питч из 5 слайдов: Умное агротехническое решение',
    },
    scenarioEn:
      'Pitch an affordable smart farming tool (such as a low-cost soil sensor, solar irrigation valve, or telemetry alert box) to regional farm directors in 5 structured slides.',
    scenarioTranslation: {
      uz: 'Mintaqaviy fermer xoʻjaliklari rahbarlariga hamyonbop aqlli qishloq xoʻjaligi qurilmasini (masalan, tuproq datchigi yoki quyosh energiyali sugʻorish klapani) 5 slaydda taqdim eting.',
      en: 'Build a 5-slide startup pitch for a practical smart-farming device.',
      ru: 'Подготовьте 5-слайдовую презентацию доступного умного решения для местных фермеров.',
    },
    guidingQuestionsEn: [
      'Slide 1: Problem — What wastes water, fuel, or time on local farms?',
      'Slide 2: Solution — What is your product name and core idea?',
      'Slide 3: How It Works — Which sensors or machine parts does it use?',
      'Slide 4: Benefits — How much cost or time does it save?',
      'Slide 5: Call to Action — What pilot test do you propose?',
    ],
    sentenceStartersEn: [
      'Slide 1 (Problem): Many local farms struggle with ...',
      'Slide 2 (Solution): Our device solves this by ...',
      'Slide 3 (How it works): It uses ... to measure ...',
      'Slide 4 (Benefits): Farmers can save up to ...',
      'Slide 5 (Call to action): Join our pilot program on ...',
    ],
  },
];
