import type { NewsItem } from '@/src/types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    date: '2026-11-18',
    category: 'agri-innovation',
    level: 'A2',
    title: {
      uz: 'GPS avtopilot dalalarda yoqilgʻini qanday tejaydi',
      en: 'How GPS Auto-Steer Reduces Overlap and Fuel Waste',
      ru: 'Как GPS-автопилот сокращает перекрытия и расход топлива',
    },
    summary: {
      uz: 'Zamonaviy traktorlar sunʼiy yoʻldosh signallari yordamida bir tekis qator oladi.',
      en: 'Modern tractors use satellite guidance to keep straight rows and save diesel fuel.',
      ru: 'Современные тракторы используют спутниковую навигацию для ровных проходов и экономии топлива.',
    },
    bodyEn:
      'Many farms today use GPS auto-steer systems on tractors and sprayers. Without guidance, drivers sometimes overlap two passes on the same soil. Overlap wastes fuel, seeds, and fertilizer. With GPS guidance, the tractor follows a digital line with high accuracy, even in dust or at night.',
    bodyTranslation: {
      uz: 'Bugungi kunda koʻplab fermer xoʻjaliklari traktor va purkagichlarda GPS avtopilot tizimlaridan foydalanadi. Yoʻnaltirishsiz haydovchilar baʼzan bir joydan ikki marta oʻtib ketadi. Bu esa yoqilgʻi, urugʻ va oʻgʻitni isrof qiladi. GPS bilan traktor hatto changda yoki tunda ham raqamli chiziq boʻylab aniq harakatlanadi.',
      en: 'Many farms today use GPS auto-steer systems on tractors and sprayers.',
      ru: 'Сегодня многие хозяйства используют системы GPS-автопилота на тракторах и опрыскивателях. Без навигации водитель может перекрывать соседние проходы, что ведёт к перерасходу топлива, семян и удобрений. С GPS трактор идёт по цифровой линии даже в пыли и ночью.',
    },
    quizQuestionIds: ['q_news_1', 'q_news_2'],
  },
  {
    id: 'news-2',
    date: '2026-11-14',
    category: 'tech',
    level: 'A2',
    title: {
      uz: 'Qishloq xoʻjaligi dronlari va dala monitoringi',
      en: 'Agricultural Drones Speed Up Crop Health Inspection',
      ru: 'Агродроны ускоряют мониторинг состояния посевов',
    },
    summary: {
      uz: 'Multispektral kamerali dronlar suv yetishmaydigan hududlarni tezda aniqlaydi.',
      en: 'Drones with special sensors help engineers spot dry zones and pests early.',
      ru: 'Дроны со специальными датчиками помогают вовремя находить засушливые зоны и вредителей.',
    },
    bodyEn:
      'Walking across a 200-hectare field takes many hours. Today, technicians fly lightweight agricultural drones over crops in twenty minutes. The drone camera checks leaf color and sends a field map to a tablet. Engineers then adjust irrigation or spraying only where the crop needs help.',
    bodyTranslation: {
      uz: '200 gektar dalani piyoda aylanish koʻp soat vaqt oladi. Bugun mutaxassislar yengil agrodronlarni ekinlar ustidan yigirma daqiqada uchiradi. Dron kamerasi barg rangini tekshirib, planshetga dala xaritasini yuboradi. Muhandislar esa sugʻorish yoki purkashni faqat kerakli joyga moslashtiradi.',
      en: 'Drones check crop color in twenty minutes and send field maps to engineers.',
      ru: 'Осмотр поля в 200 гектаров пешком занимает много часов. Сегодня инженеры запускают лёгкие агродроны всего на двадцать минут. Камера оценивает цвет листьев и передаёт карту на планшет, позволяя точечно настроить полив или опрыскивание.',
    },
    quizQuestionIds: ['q_news_3'],
  },
  {
    id: 'news-3',
    date: '2026-11-10',
    category: 'tips',
    level: 'A2',
    title: {
      uz: 'Shina bosimini tekshirish tuproqni asraydi',
      en: 'Checking Tractor Tire Pressure Protects Soil Structure',
      ru: 'Контроль давления в шинах трактора защищает почву',
    },
    summary: {
      uz: 'Dala va yoʻl uchun mos bosim tanlash tortish kuchini oshiradi.',
      en: 'Correct tire inflation improves traction and reduces soil compaction.',
      ru: 'Правильное давление повышает тягу и снижает уплотнение почвы.',
    },
    bodyEn:
      'Before driving a tractor into a wet field, mechanics always check tire pressure with a gauge. Very high pressure pushes the tire deep into the soil and creates hard tracks. Lower field pressure spreads the tractor weight over a wider area, which improves traction and keeps soil soft for roots.',
    bodyTranslation: {
      uz: 'Traktorni nam dalaga haydashdan oldin mexaniklar doimo manometr bilan shina bosimini tekshiradi. Juda yuqori bosim shinani tuproqqa chuqur botirib, qattiq izlar qoldiradi. Dala uchun moʻljallangan pastroq bosim ogʻirlikni kengroq maydonga taqsimlaydi va ildizlar uchun tuproqni yumshoq saqlaydi.',
      en: 'Checking tire pressure reduces soil compaction and improves traction.',
      ru: 'Перед выездом в поле механики проверяют давление манометром. Слишком высокое давление сильно уплотняет почву. Сниженное полевое давление распределяет вес трактора по большей площади, улучшая сцепление.',
    },
  },
  {
    id: 'news-4',
    date: '2026-11-05',
    category: 'tech',
    level: 'B1',
    title: {
      uz: 'Tomchilatib sugʻorish nasoslarida aqlli datchiklar',
      en: 'Soil Moisture Sensors Automate Drip Irrigation Pumps',
      ru: 'Датчики влажности почвы автоматизируют насосы капельного полива',
    },
    summary: {
      uz: 'Namlik datchiklari nasosni faqat tuproq quriganida ishga tushiradi.',
      en: 'Automated valves and sensors save water during hot summer months.',
      ru: 'Автоматические клапаны и датчики экономят воду в жаркий сезон.',
    },
    bodyEn:
      'In dry agricultural regions, saving water is a top engineering priority. Modern drip irrigation systems use underground moisture sensors connected to a pump controller. When soil moisture drops below a target level, the controller opens the main valve automatically and stops the pump once the root zone is hydrated.',
    bodyTranslation: {
      uz: 'Qurgʻoqchil hududlarda suvni tejash asosiy muhandislik vazifasidir. Zamonaviy tomchilatib sugʻorish tizimlari nasos boshqaruvchisiga ulangan yerosti namlik datchiklaridan foydalanadi. Namlik meʼyordan tushganda tizim asosiy klapanni ochadi va ildiz zonasi toʻyingach toʻxtatadi.',
      en: 'Moisture sensors automate irrigation valves and conserve water.',
      ru: 'В засушливых регионах экономия воды — главный приоритет. Датчики влажности в корневой зоне передают сигнал контроллеру насоса: при снижении влажности клапан открывается автоматически и закрывается после полива.',
    },
  },
  {
    id: 'news-5',
    date: '2026-10-29',
    category: 'agri-innovation',
    level: 'B1',
    title: {
      uz: 'Elektr va gibrid bogʻ traktorlari',
      en: 'Compact Electric Tractors Enter Orchard and Greenhouse Work',
      ru: 'Компактные электротракторы приходят в сады и теплицы',
    },
    summary: {
      uz: 'Jim va chiqindisiz traktorlar yopiq issiqxonalar uchun qulay.',
      en: 'Quiet, zero-exhaust electric tractors improve air quality inside greenhouses.',
      ru: 'Тихие электротракторы без выхлопа улучшают условия работы в теплицах.',
    },
    bodyEn:
      'While heavy diesel tractors still dominate open grain fields, compact battery-electric tractors are becoming popular inside greenhouses and fruit orchards. Because they produce no exhaust smoke and very little noise, operators can work safely in enclosed spaces while charging batteries from solar panels.',
    bodyTranslation: {
      uz: 'Katta gʻalla maydonlarida dizel traktorlar yetakchi boʻlsa-da, ixcham akkumulyatorli elektr traktorlar issiqxona va bogʻlarda ommalashmoqda. Ular tutun chiqarmaydi va shovqini past boʻlgani uchun yopiq joylarda xavfsiz ishlaydi.',
      en: 'Compact electric tractors offer quiet, emission-free work in greenhouses.',
      ru: 'Хотя на крупных полях по-прежнему доминируют дизельные тракторы, компактные электрические модели становятся популярны в теплицах и садах благодаря отсутствию выхлопов и низкому шуму.',
    },
  },
  {
    id: 'news-6',
    date: '2026-10-22',
    category: 'tips',
    level: 'A2',
    title: {
      uz: 'Hosil yigʻimidan oldin kombaynni tayyorlash',
      en: 'Five Pre-Harvest Checks for Combine Harvesters',
      ru: 'Пять проверок комбайна перед началом уборки',
    },
    summary: {
      uz: 'Tasma, pichoq va podshipniklarni oldindan tekshirish toʻxtab qolishning oldini oladi.',
      en: 'Inspecting belts, knives, and bearings before harvest prevents costly downtime.',
      ru: 'Осмотр ремней, ножей и подшипников до жатвы предотвращает простои.',
    },
    bodyEn:
      'During harvest, every hour counts because rain can damage ripe grain. Before entering the field, mechanics inspect drive belts for cracks, sharpen cutter-bar knives, grease bearings, clean the radiator screen, and test the grain tank unloading auger.',
    bodyTranslation: {
      uz: 'Yigʻim-terim paytida har bir soat gʻanimat, chunki yomgʻir pishgan donni buzishi mumkin. Dalaga chiqishdan oldin mexaniklar tasmalarni, oʻrish pichoqlarini, podshipniklarni, radiator toʻrini va tushirish shnegini tekshiradi.',
      en: 'Pre-harvest checks prevent breakdowns when harvest weather is tight.',
      ru: 'Во время уборки дорог каждый час. До выезда в поле механики проверяют приводные ремни, заточку ножей жатки, смазку подшипников, сетку радиатора и работу выгрузного шнека.',
    },
  },
  {
    id: 'news-7',
    date: '2026-10-16',
    category: 'tech',
    level: 'B1',
    title: {
      uz: 'Telemetriya yordamida masofaviy diagnostika',
      en: 'Machine Telemetry Alerts Mechanics Before Breakdowns Happen',
      ru: 'Телеметрия предупреждает механиков о неисправности заранее',
    },
    summary: {
      uz: 'Dvigatel harorati va moy bosimi maʼlumotlari ustaxonaga real vaqtda keladi.',
      en: 'Sensors send engine temperature and oil pressure alerts straight to the workshop.',
      ru: 'Датчики передают температуру двигателя и давление масла прямо в сервис.',
    },
    bodyEn:
      'Modern agricultural fleets often include onboard telemetry modules. If coolant temperature rises or hydraulic pressure drops, the system sends an alert to the fleet manager. Mechanics can bring the right spare filter or hose directly to the field instead of towing the tractor back.',
    bodyTranslation: {
      uz: 'Zamonaviy texnika parklarida bort telemetriya modullari mavjud. Agar sovutish suyuqligi harorati koʻtarilsa yoki gidravlik bosim tushsa, tizim mexanikka ogohlantirish yuboradi. Natijada kerakli ehtiyot qism toʻgʻridan-toʻgʻri dalaga yetkaziladi.',
      en: 'Telemetry helps service teams bring the right parts to the field faster.',
      ru: 'Современная техника оснащается телеметрией: при росте температуры или падении давления масла сервис получает сигнал и сразу везёт нужную запчасть в поле.',
    },
  },
  {
    id: 'news-8',
    date: '2026-10-10',
    category: 'agri-innovation',
    level: 'B1',
    title: {
      uz: 'Oʻzgaruvchan meʼyorli oʻgʻitlash texnologiyasi',
      en: 'Variable-Rate Spreaders Apply Fertilizer Only Where Needed',
      ru: 'Разбрасыватели с переменной нормой вносят удобрения точно по карте',
    },
    summary: {
      uz: 'Dala xaritasi asosida meʼyorni oʻzgartirish xarajatlarni kamaytiradi.',
      en: 'Prescription maps adjust spreader flow rate automatically across each field zone.',
      ru: 'Карты-задания автоматически регулируют норму внесения по зонам поля.',
    },
    bodyEn:
      'Not every square meter of a field has the same soil fertility. Using soil sample maps, a variable-rate spreader opens or closes its metering gate automatically as the tractor moves. Rich zones receive less fertilizer, while nutrient-poor zones receive the exact amount required.',
    bodyTranslation: {
      uz: 'Daladagi har bir kvadrat metrning unumdorligi bir xil emas. Tuproq tahlili xaritasiga koʻra oʻzgaruvchan meʼyorli sepuvchi traktor harakatida dozani avtomatik boshqaradi.',
      en: 'Variable-rate spreaders match fertilizer output to soil maps.',
      ru: 'Плодородие на разных участках поля неодинаково. По карте почвенного анализа разбрасыватель автоматически меняет дозировку на ходу.',
    },
  },
  {
    id: 'news-9',
    date: '2026-10-03',
    category: 'platform',
    level: 'A2',
    title: {
      uz: 'AgroLingoʼda yangi: «Texnikani bilib ol» interaktiv sxemalari',
      en: 'New on AgroLingo: Interactive Machine Diagrams for Engineers',
      ru: 'Новое в AgroLingo: интерактивные схемы узлов машин',
    },
    summary: {
      uz: 'Traktor, dvigatel, gidravlika va kombayn qismlarini bosib, inglizcha talaffuzini tinglang.',
      en: 'Click parts on tractor, engine, and hydraulic diagrams to hear pronunciation.',
      ru: 'Нажимайте на узлы трактора, двигателя и гидросистемы, чтобы услышать произношение.',
    },
    bodyEn:
      'Technical vocabulary is much easier to remember when you see how parts fit together. Open the Know Your Machine section on your dashboard to inspect five interactive SVG diagrams, listen to English terms, and read practical maintenance tips.',
    bodyTranslation: {
      uz: 'Qismlar qanday bogʻlanishini koʻrganingizda texnik soʻzlarni eslab qolish ancha osonlashadi. Boshqaruv panelidagi «Texnikani bilib ol» boʻlimida beshta interaktiv sxemani oʻrganing.',
      en: 'Use the interactive diagrams on your dashboard to connect English terms with real machine parts.',
      ru: 'Технические термины запоминаются быстрее, когда видна схема узла. Откройте раздел «Изучи машину» на дашборде для работы с интерактивными схемами.',
    },
  },
  {
    id: 'news-10',
    date: '2026-09-26',
    category: 'tips',
    level: 'B1',
    title: {
      uz: 'Texnik hisobotlarni ingliz tilida aniq yozish usuli',
      en: 'Writing Clear Machine Fault Reports in Three Short Steps',
      ru: 'Как чётко написать отчёт о неисправности на английском в 3 шага',
    },
    summary: {
      uz: 'Alomat, tekshirilgan tugun va keyingi harakatni qisqa gaplarda bayon qiling.',
      en: 'Describe the symptom, the inspection result, and the recommended repair action.',
      ru: 'Опишите симптом, результат осмотра и предлагаемое действие.',
    },
    bodyEn:
      'International workshops value short, clear fault reports. Start with the symptom ("The tractor loses hydraulic lift power"), add what you checked ("The reservoir fluid is low and one hose is leaking"), and end with the action ("Replace the damaged hose and top up hydraulic oil").',
    bodyTranslation: {
      uz: 'Xalqaro ustaxonalarda qisqa va aniq nosozlik hisobotlari qadrlanadi. Avval belgini yozing, soʻng tekshiruv natijasini va tavsiya etilgan taʼmirlash chorasini koʻrsating.',
      en: 'Structure fault reports as Symptom, Inspection, and Action.',
      ru: 'В международных сервисах ценят краткость: Симптом — Результат проверки — Необходимое действие.',
    },
  },
];
