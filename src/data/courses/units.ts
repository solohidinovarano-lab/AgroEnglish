import type { Unit } from '@/src/types';

export const UNITS: Unit[] = [
  {
    id: 'unit-1',
    order: 1,
    level: 'A2',
    topicTag: 'machines',
    iconId: 'Tractor',
    title: {
      uz: '1-boʻlim: Qishloq xoʻjaligi mashinalari va texnik tavsiflar',
      en: 'Unit 1: Farm Machinery & Equipment Specifications',
      ru: 'Раздел 1: Сельскохозяйственные машины и характеристики',
    },
    description: {
      uz: 'Traktorlar, kombaynlar, osma qurollar va mashina oʻlchamlarini ingliz tilida tasvirlashni oʻrganing.',
      en: 'Learn to name core farm machines, describe implement functions, and read technical specifications.',
      ru: 'Научитесь называть сельхозтехнику, описывать функции орудий и читать спецификации.',
    },
    lessonIds: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3'],
  },
  {
    id: 'unit-2',
    order: 2,
    level: 'A2',
    topicTag: 'engine',
    iconId: 'Gauge',
    title: {
      uz: '2-boʻlim: Dizel dvigateli va quvvat tizimlari',
      en: 'Unit 2: Diesel Engine & Power Systems',
      ru: 'Раздел 2: Дизельный двигатель и системы питания',
    },
    description: {
      uz: 'Dvigatel qismlari, yonilgʻi taʼminoti, sovutish va moylash tizimlarini ingliz tilida tushuntiring.',
      en: 'Understand diesel engine components, air-fuel intake, cooling circuits, and lubrication checks.',
      ru: 'Изучите устройство дизельного двигателя, системы питания, охлаждения и смазки.',
    },
    lessonIds: ['lesson-2-1', 'lesson-2-2', 'lesson-2-3'],
  },
  {
    id: 'unit-3',
    order: 3,
    level: 'A2',
    topicTag: 'hydraulics',
    iconId: 'Cog',
    title: {
      uz: '3-boʻlim: Gidravlika va transmissiya tizimlari',
      en: 'Unit 3: Hydraulics, Transmission & PTO',
      ru: 'Раздел 3: Гидравлика, трансмиссия и ВОМ',
    },
    description: {
      uz: 'Gidronasos, gidrosilindr, uzatmalar qutisi va QQV ulanishini ingliz tilida qiyoslab tasvirlang.',
      en: 'Describe hydraulic circuits, gearboxes, differential locks, and PTO connections using comparatives.',
      ru: 'Описывайте гидросистемы, коробки передач, блокировку дифференциала и подключение ВОМ.',
    },
    lessonIds: ['lesson-3-1', 'lesson-3-2', 'lesson-3-3'],
  },
  {
    id: 'unit-4',
    order: 4,
    level: 'A2',
    topicTag: 'tools',
    iconId: 'Wrench',
    title: {
      uz: '4-boʻlim: Ustaxona asboblari va aniq oʻlchash',
      en: 'Unit 4: Workshop Tools & Precision Measurement',
      ru: 'Раздел 4: Инструменты мастерской и точные измерения',
    },
    description: {
      uz: 'Qoʻl va elektr asboblari, shtangensirkul, moment kaliti va koʻrsatmalarni ingliz tilida qoʻllang.',
      en: 'Master hand tools, torque wrenches, calipers, gauges, and imperative workshop instructions.',
      ru: 'Освойте ручной инструмент, динамометрические ключи, штангенциркули и инструкции.',
    },
    lessonIds: ['lesson-4-1', 'lesson-4-2', 'lesson-4-3'],
  },
  {
    id: 'unit-5',
    order: 5,
    level: 'B1',
    topicTag: 'maintenance',
    iconId: 'ClipboardCheck',
    title: {
      uz: '5-boʻlim: Texnik xizmat va nosozlik diagnostikasi',
      en: 'Unit 5: Maintenance & Fault Diagnosis',
      ru: 'Раздел 5: Техническое обслуживание и диагностика',
    },
    description: {
      uz: 'TXK jadvallari, alomatlarni tahlil qilish va ustaxona hisobotlarini B1 darajasida olib boring.',
      en: 'Perform daily maintenance checklists, diagnose machine symptoms, and write clear service reports.',
      ru: 'Работайте с картами ТО, диагностируйте неисправности и составляйте отчёты о ремонте.',
    },
    lessonIds: ['lesson-5-1', 'lesson-5-2', 'lesson-5-3'],
  },
  {
    id: 'unit-6',
    order: 6,
    level: 'B1',
    topicTag: 'safety',
    iconId: 'ShieldAlert',
    title: {
      uz: '6-boʻlim: Ustaxona va dala xavfsizligi qoidalari',
      en: 'Unit 6: Workshop & Field Safety Protocols',
      ru: 'Раздел 6: Техника безопасности в мастерской и поле',
    },
    description: {
      uz: 'SHHV, ogohlantirish belgilari, Lockout/Tagout va QQV xavfsizligini modal feʼllar bilan ifodalang.',
      en: 'Communicate PPE rules, lockout procedures, slope stability, and PTO safety with modals.',
      ru: 'Формулируйте требования СИЗ, блокировки LOTO, работы на склонах и безопасности ВОМ.',
    },
    lessonIds: ['lesson-6-1', 'lesson-6-2', 'lesson-6-3'],
  },
  {
    id: 'unit-7',
    order: 7,
    level: 'B1',
    topicTag: 'field-operations',
    iconId: 'Sprout',
    title: {
      uz: '7-boʻlim: Dala ishlari, ekin parvarishi va saqlash',
      en: 'Unit 7: Field Operations, Crop Care & Storage',
      ru: 'Раздел 7: Полевые работы, уход и хранение урожая',
    },
    description: {
      uz: 'Shudgorlash, ekish, purkash, sugʻorish va don saqlash jarayonlarini majhul nisbatda bayon qiling.',
      en: 'Describe tillage, precision seeding, spraying, irrigation, and grain storage in technical passive voice.',
      ru: 'Описывайте вспашку, сев, опрыскивание, полив и хранение зерна в страдательном залоге.',
    },
    lessonIds: ['lesson-7-1', 'lesson-7-2', 'lesson-7-3'],
  },
  {
    id: 'unit-8',
    order: 8,
    level: 'B1',
    topicTag: 'precision-ag',
    iconId: 'Satellite',
    title: {
      uz: '8-boʻlim: Aniq dehqonchilik, dronlar va muhandislik biznesi',
      en: 'Unit 8: Precision Agriculture, Smart Tech & Parts Business',
      ru: 'Раздел 8: Точное земледелие, дроны и сервис запчастей',
    },
    description: {
      uz: 'GPS avtopilot, agrodronlar, telemetriya, ehtiyot qism buyurtmasi va startap taqdimoti koʻnikmalari.',
      en: 'Master GPS auto-steer, drones, telemetry, spare-parts ordering, and engineering innovation pitches.',
      ru: 'Освойте GPS-автопилот, агродроны, телеметрию, заказ запчастей и презентацию стартап-проекта.',
    },
    lessonIds: ['lesson-8-1', 'lesson-8-2', 'lesson-8-3'],
  },
];

export const UNITS_BY_ID: Record<string, Unit> = Object.fromEntries(UNITS.map((u) => [u.id, u]));
