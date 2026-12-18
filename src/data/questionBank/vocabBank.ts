import type { CEFRLevel, ErrorCategory, Question, QuestionType, Skill } from '@/src/types';

type VocabQTuple = readonly [
  id: string,
  type: QuestionType,
  level: CEFRLevel,
  topic: string,
  prompt: string,
  options: ReadonlyArray<{ id: string; text: string }> | undefined,
  correct: readonly string[],
  uzExp: string,
  enExp: string,
  ruExp: string,
  uzHint: string,
  enHint: string,
  ruHint: string,
  errorCat: ErrorCategory,
  audioText?: string,
];

function buildVocabQs(rows: readonly VocabQTuple[]): Question[] {
  return rows.map((r) => ({
    id: r[0],
    type: r[1],
    skill: 'vocabulary' as Skill,
    level: r[2],
    topic: r[3],
    tags: [r[3], r[2], 'vocabulary'],
    prompt: r[4],
    options: r[5] ? r[5].map((o) => ({ ...o })) : undefined,
    correct: [...r[6]],
    explanation: { uz: r[7], en: r[8], ru: r[9] },
    hints: [
      { uz: r[10], en: r[11], ru: r[12] },
      {
        uz: `Mavzu: ${r[3]}. Texnik maʼnosini eslang.`,
        en: `Topic focus: ${r[3]}. Think about the component function.`,
        ru: `Тема: ${r[3]}. Вспомните назначение узла.`,
      },
      {
        uz: 'Kalit soʻzlar va birinchi harflarga eʼtibor bering.',
        en: 'Focus on the key technical action verb in the sentence.',
        ru: 'Обратите внимание на ключевое действие в предложении.',
      },
    ],
    difficulty: r[2] === 'A2' ? 2 : 3,
    points: r[2] === 'A2' ? 10 : 15,
    source: 'bank',
    errorCategory: r[13],
    audioText: r[14],
  }));
}

function mc(a: string, b: string, c: string, d: string) {
  return [
    { id: 'a', text: a },
    { id: 'b', text: b },
    { id: 'c', text: c },
    { id: 'd', text: d },
  ];
}

const TF_OPTS = [
  { id: 'true', text: 'True' },
  { id: 'false', text: 'False' },
] as const;

const VOCAB_ROWS: readonly VocabQTuple[] = [
  // Unit 1 IDs referenced in demoUsers (q_u1_1..q_u1_5)
  ['q_u1_1', 'multiple-choice', 'A2', 'machines', 'Which implement turns over the top layer of soil before sowing?', mc('combine harvester', 'mouldboard plough', 'grain auger', 'hydraulic jack'), ['b'], 'Plug (plough) tuproqning ustki qatlamini agʻdaradi.', 'A mouldboard plough turns over topsoil before planting.', 'Отвальный плуг переворачивает верхний слой почвы перед севом.', 'Tuproqni agʻdaruvchi qurol.', 'Look for the tillage implement.', 'Орудие для вспашки.', 'vocab-meaning'],
  ['q_u1_2', 'multiple-choice', 'A2', 'machines', 'What part at the rear of a tractor connects mounted implements like a plough?', mc('three-point hitch', 'exhaust stack', 'air filter', 'grain tank'), ['a'], 'Uch nuqtali osma (three-point hitch) osma qurollarni ulaydi.', 'The three-point hitch connects mounted implements.', 'Трёхточечная навеска крепит навесные орудия.', 'Orqa qismdagi uch nuqtali mexanizm.', 'Rear triangle linkage.', 'Заднее крепление орудий.', 'vocab-meaning'],
  ['q_u1_3', 'drag-drop-label', 'A2', 'machines', 'Place each label onto the matching Tractor Diagram pin [diagram:tractor].', [
    { id: 'cab', text: 'Operator Cab (ROPS)' },
    { id: 'hood', text: 'Engine Hood' },
    { id: 'three-point', text: 'Three-Point Hitch & PTO' },
    { id: 'rear-wheel', text: 'Rear Drive Tire' },
  ], ['cab', 'hood', 'three-point', 'rear-wheel'], 'Kabina tepada, kapot oldinda, orqa shina ostida va uch nuqtali osma orqada joylashadi.', 'Cab protects the driver, hood covers the engine, rear tire drives, and hitch sits at the back.', 'Кабина защищает водителя, капот закрывает двигатель, сзади навеска и ведущее колесо.', 'Har bir raqamli pin ustiga mos nomni joylashtiring.', 'Match each numbered tractor zone to its label.', 'Соотнесите точки на схеме с узлами.', 'vocab-meaning'],
  ['q_u1_4', 'fill-blank', 'A2', 'machines', 'A ___ breaks soil clods and levels the seedbed after ploughing.', undefined, ['harrow', 'disc harrow'], 'Borona (harrow) shudgorlashdan keyin kesaklarni maydalaydi.', 'A harrow breaks clods and levels soil after ploughing.', 'Борона разбивает комья и выравнивает поле после вспашки.', 'B harfi bilan boshlanadi (inglizchada h...).', 'Starts with "h" — breaks clods.', 'Начинается с "h".', 'spelling'],
  ['q_u1_5', 'true-false', 'A2', 'machines', 'A combine harvester cuts, threshes, and cleans grain crops in a single pass.', TF_OPTS, ['true'], 'Toʻgʻri: kombayn bir oʻtishda oʻradi, yanchadi va tozalaydi.', 'True — a combine harvester combines cutting, threshing, and cleaning.', 'Верно: комбайн объединяет жатку, обмолот и очистку.', 'Nomining oʻzi "combine" (birlashtirmoq).', 'Think about what "combine" means.', 'Подумайте о значении слова "combine".', 'vocab-meaning'],

  // Machines & Specs (25)
  ['q_voc_1', 'multiple-choice', 'A2', 'machines', 'Which part of a combine holds clean wheat until unloading?', mc('grain tank', 'furrow opener', 'drawbar', 'dipstick'), ['a'], 'Don bunkeri (grain tank) toza donni saqlaydi.', 'The grain tank stores harvested grain inside the combine.', 'Зерновой бункер хранит чистое зерно до выгрузки.', 'Don saqlanadigan idish.', 'Tank on top of the combine.', 'Бункер для зерна.', 'vocab-meaning'],
  ['q_voc_2', 'multiple-choice', 'A2', 'machines', 'Which rotating spiral screw moves grain out of the combine tank?', mc('unloading auger', 'pickup reel', 'rubber track', 'press wheel'), ['a'], 'Tushirish shnegi (auger) donni trubadan chiqaradi.', 'The unloading auger transfers grain via a spiral screw.', 'Выгрузной шнек подаёт зерно по спиральной трубе.', 'Spiral vintli quvur.', 'Spiral screw tube.', 'Спиральный винт.', 'vocab-meaning'],
  ['q_voc_3', 'multiple-choice', 'A2', 'machines', 'Which implement compresses cut dry hay or straw into tight bundles?', mc('baler', 'sprayer', 'subsoiler', 'front loader'), ['a'], 'Press-yigʻuvchi (baler) pichan va somonni toyalaydi.', 'A baler compresses hay or straw into round or square bales.', 'Пресс-подборщик формирует тюки сена или соломы.', 'Toya bogʻlaydigan mashina.', 'Makes round or square bales.', 'Формирует тюки.', 'vocab-meaning'],
  ['q_voc_4', 'matching', 'A2', 'machines', 'Match each implement to its main job: Plough | Seeder | Mower | Sprayer.', [
    { id: 'Plough', text: 'Turns over topsoil' },
    { id: 'Seeder', text: 'Places seeds in rows' },
    { id: 'Mower', text: 'Cuts grass or alfalfa' },
    { id: 'Sprayer', text: 'Applies liquid protection' },
  ], ['Plough::Turns over topsoil', 'Seeder::Places seeds in rows', 'Mower::Cuts grass or alfalfa', 'Sprayer::Applies liquid protection'], 'Har bir mashina oʻz dala operatsiyasini bajaradi.', 'Each farm implement performs one distinct field operation.', 'Каждое орудие выполняет свою полевую задачу.', 'Feʼllarga qarang: turns, places, cuts, applies.', 'Pair nouns with matching action phrases.', 'Свяжите машину с действием.', 'vocab-meaning'],
  ['q_voc_5', 'short-answer', 'A2', 'measurement', 'Type the full English unit abbreviated as "HP" for tractor engine power.', undefined, ['horsepower'], 'HP — horsepower (ot kuchi).', 'HP stands for horsepower.', 'HP расшифровывается как horsepower.', 'Ikki soʻz qoʻshilgan: ot + kuch.', 'Horse + ...', 'Лошадиная сила на английском.', 'spelling'],
  ['q_voc_6', 'multiple-choice', 'A2', 'measurement', 'Tire inflation on farm tractors is commonly measured in ___.', mc('bar', 'hectares', 'RPM', 'degrees Celsius'), ['a'], 'Shina bosimi bar birlikda oʻlchanadi.', 'Pressure is measured in bar (or PSI).', 'Давление в шинах измеряют в барах.', 'Bosim birligi.', 'Unit of pressure.', 'Единица давления.', 'vocab-meaning'],
  ['q_voc_7', 'multiple-choice', 'B1', 'machines', 'Why do heavy crawlers use rubber tracks instead of narrow tires?', mc('To reduce soil compaction', 'To eliminate engine coolant', 'To disable steering', 'To raise fuel exhaust'), ['a'], 'Rezina gusenitsa ogʻirlikni taqsimlab, tuproq zichlanishini kamaytiradi.', 'Rubber tracks spread machine weight and cut soil compaction.', 'Резиновые гусеницы уменьшают уплотнение почвы.', 'Tuproqqa tushadigan bosim haqida oʻylang.', 'Think about weight distribution on soil.', 'Подумайте о давлении на почву.', 'vocab-meaning'],
  ['q_voc_8', 'fill-blank', 'B1', 'machines', 'The ___ frame (ROPS) protects the tractor operator during a rollover.', undefined, ['roll-over protective', 'rops', 'cab'], 'ROPS himoya karkasi agʻdarilishda operatorni asraydi.', 'ROPS protects the driver if a tractor tips over.', 'Каркас ROPS защищает оператора при опрокидывании.', 'Toʻrt harfli qisqartma.', '4-letter abbreviation.', 'Четырёхбуквенная аббревиатура.', 'vocab-meaning'],
  ['q_voc_9', 'word-formation', 'B1', 'machines', 'Complete with the right noun form: A precision seed drill improves uniform ___ (GERMINATE).', undefined, ['germination'], '"uniform" sifatidan keyin ot (germination) keladi.', 'After the adjective "uniform", use the noun "germination".', 'После прилагательного требуется существительное germination.', 'Oxiriga -tion qoʻshing.', 'Add the noun suffix -tion.', 'Суффикс -tion.', 'vocab-meaning'],
  ['q_voc_10', 'multiple-choice', 'B1', 'machines', 'Which part at the front of a combine cuts standing wheat stalks?', mc('cutting header', 'press wheel', 'drawbar pin', 'oil sump'), ['a'], 'Oʻrish apparati (cutting header) poyalarni kesadi.', 'The cutting header slices and gathers standing crops.', 'Жатка (cutting header) срезает стебли.', 'Kombaynning old qismi.', 'Mounted on the front of a combine.', 'Передняя часть комбайна.', 'vocab-meaning'],
  ['q_voc_11', 'multiple-choice', 'B1', 'machines', 'On a precision seeder, what firms soil over planted seeds to preserve moisture?', mc('press wheel', 'threshing drum', 'exhaust stack', 'flywheel'), ['a'], 'Zichlovchi gʻildirak (press wheel) urugʻ ustini bosadi.', 'The press wheel closes the furrow and firms soil over seeds.', 'Прикатывающее колесо уплотняет почву над семенем.', 'Seyalkaning eng orqa gʻildiragi.', 'Wheel at the back of the row unit.', 'Заднее колесо секции сеялки.', 'vocab-meaning'],
  ['q_voc_12', 'true-false', 'B1', 'machines', 'A drawbar is used to tow heavy grain trailers behind a tractor.', TF_OPTS, ['true'], 'Toʻgʻri: tortish brusi (drawbar) tirkamalarni tortadi.', 'True — a drawbar pulls towed trailers safely.', 'Верно: тяговый брус предназначен для буксировки прицепов.', 'Tirkama ulash joyi.', 'Towing point below the PTO.', 'Точка сцепки прицепа.', 'vocab-meaning'],

  // Engine & Power (20)
  ['q_voc_13', 'multiple-choice', 'A2', 'engine', 'Which engine part moves up and down inside the cylinder?', mc('piston', 'radiator', 'alternator', 'muffler'), ['a'], 'Porshen (piston) silindr ichida yuqori-pastga yuradi.', 'The piston travels up and down inside the cylinder.', 'Поршень движется вверх и вниз внутри цилиндра.', 'Silindr ichidagi harakatlanuvchi qism.', 'Moves linearly inside the cylinder.', 'Движется внутри цилиндра.', 'vocab-meaning'],
  ['q_voc_14', 'multiple-choice', 'A2', 'engine', 'Which rod is pulled out to inspect the engine oil level?', mc('dipstick', 'crankshaft', 'thermostat', 'nozzle'), ['a'], 'Shchup (dipstick) moy darajasini koʻrsatadi.', 'Pull and wipe the dipstick to read the oil level.', 'Масляный щуп показывает уровень масла.', 'Moy oʻlchaydigan tayoqcha.', 'Check between MIN and MAX.', 'Имеет метки MIN и MAX.', 'vocab-meaning'],
  ['q_voc_15', 'drag-drop-label', 'A2', 'engine', 'Label the Diesel Engine diagram parts accurately [diagram:engine].', [
    { id: 'air-filter', text: 'Air Filter' },
    { id: 'radiator', text: 'Cooling Radiator' },
    { id: 'injector', text: 'Fuel Injector' },
    { id: 'oil-pan', text: 'Oil Sump & Dipstick' },
  ], ['air-filter', 'radiator', 'injector', 'oil-pan'], 'Havo filtri chapda, radiator oʻrtada, forsunka oʻngda va karter pastda joylashgan.', 'Air filter cleans intake air, radiator cools coolant, injector sprays fuel, sump holds oil.', 'Воздушный фильтр слева, радиатор по центру, форсунка справа, картер снизу.', 'Har bir tugunni rasm nuqtasiga bogʻlang.', 'Match intake, cooling, fuel, and oil zones.', 'Соотнесите узлы охлаждения, питания и смазки.', 'vocab-meaning'],
  ['q_voc_16', 'multiple-choice', 'A2', 'engine', 'What happens to a diesel engine if straw chaff blocks the radiator fins?', mc('It overheats', 'It gains horsepower', 'Tire pressure rises', 'Grain cleans faster'), ['a'], 'Radiator toʻsilsa dvigatel qizib ketadi (overheats).', 'Blocked radiator airflow makes the engine overheat.', 'При забитом радиаторе двигатель перегревается.', 'Harorat oshishi bilan bogʻliq.', 'Temperature climbs too high.', 'Растёт температура.', 'vocab-meaning'],
  ['q_voc_17', 'multiple-choice', 'B1', 'engine', 'Which belt-driven component charges the tractor battery while the engine runs?', mc('alternator', 'starter motor', 'flywheel', 'spark arrester'), ['a'], 'Generator (alternator) dvigatel ishlaganda akkumulyatorni zaryadlaydi.', 'The alternator generates charging current while running.', 'Генератор заряжает АКБ во время работы двигателя.', 'Batareyani quvvatlovchi qurilma.', 'Charges the 12V battery.', 'Заряжает аккумулятор.', 'vocab-meaning'],
  ['q_voc_18', 'multiple-choice', 'B1', 'engine', 'Which heating element warms diesel cylinders in freezing winter weather?', mc('glow plug', 'control valve', 'auger', 'chock'), ['a'], 'Choʻgʻlanma shamcha (glow plug) sovuqda qizdiradi.', 'Glow plugs preheat diesel combustion chambers.', 'Свеча накаливания прогревает камеру перед холодным пуском.', 'Sovuq ishga tushirishda yonuvchi chiroqcha.', 'Preheats before cranking.', 'Работает перед запуском.', 'vocab-meaning'],
  ['q_voc_19', 'fill-blank', 'B1', 'engine', 'The ___ converts straight piston motion into smooth rotation.', undefined, ['crankshaft'], 'Tirsakli val (crankshaft) porshen harakatini aylanishga aylantiradi.', 'The crankshaft turns reciprocating piston motion into rotation.', 'Коленвал преобразует движение поршней во вращение.', 'C harfi bilan boshlanadi.', 'Starts with "crank...".', 'Коленчатый вал по-английски.', 'spelling'],
  ['q_voc_20', 'true-false', 'A2', 'engine', 'It is safe to open a pressurized hot radiator cap immediately after stopping the engine.', TF_OPTS, ['false'], 'Notoʻgʻri: qaynoq bugʻ va suyuqlik otilib kuyishga olib kelishi mumkin.', 'False — hot coolant sprays out under pressure.', 'Неверно: кипящий антифриз под давлением может обжечь.', 'Issiq bosim ostidagi suyuqlik xavfli.', 'Boiling coolant escapes.', 'Опасность ожога.', 'vocab-meaning'],
  ['q_voc_21', 'multiple-choice', 'B1', 'engine', 'Why should an operator let a turbocharged tractor idle for two minutes before shutoff?', mc('To cool the turbocharger safely', 'To empty the fuel tank', 'To bend the drive belt', 'To deflate tires'), ['a'], 'Turbokompressor qizib qolgan moyni kuydirmasdan sovishi uchun.', 'Idling lets oil circulate and cool the hot turbocharger.', 'Холостой ход даёт турбине плавно остыть с циркуляцией масла.', 'Turbo haroratini tushirish.', 'Cooling the hot turbine.', 'Охлаждение турбины.', 'vocab-meaning'],
  ['q_voc_22', 'short-answer', 'A2', 'engine', 'Write the three-letter abbreviation for "revolutions per minute" on an engine tachometer.', undefined, ['rpm'], 'RPM — Revolutions Per Minute.', 'RPM stands for revolutions per minute.', 'RPM — обороты в минуту.', 'Uch harf: R...', 'Starts with R.', 'Три заглавные буквы.', 'vocab-meaning'],

  // Hydraulics & Transmission (18)
  ['q_voc_23', 'drag-drop-label', 'A2', 'hydraulics', 'Place the four Hydraulic Circuit parts onto the diagram [diagram:hydraulics].', [
    { id: 'reservoir', text: 'Hydraulic Reservoir' },
    { id: 'pump', text: 'Hydraulic Pump' },
    { id: 'valve', text: 'Control Valve' },
    { id: 'cylinder', text: 'Hydraulic Cylinder' },
  ], ['reservoir', 'pump', 'valve', 'cylinder'], 'Gidrobakdan moy nasosga, undan klapan orqali silindrga boradi.', 'Reservoir -> Pump -> Control Valve -> Hydraulic Cylinder.', 'Гидробак -> Насос -> Распределитель -> Гидроцилиндр.', 'Oqim yoʻnalishini chapdan oʻngga kuzating.', 'Trace fluid flow left to right.', 'Проследите путь масла слева направо.', 'vocab-meaning'],
  ['q_voc_24', 'multiple-choice', 'A2', 'hydraulics', 'Which safety component opens automatically if hydraulic pressure becomes dangerously high?', mc('relief valve', 'oil dipstick', 'exhaust pipe', 'wheel rim'), ['a'], 'Saqlovchi klapan (relief valve) ortiqcha bosimni tushiradi.', 'A relief valve protects lines by bleeding off excess pressure.', 'Предохранительный клапан сбрасывает избыточное давление.', 'Bosimdan saqlovchi klapan.', 'Protects against overpressure.', 'Защищает от избыточного давления.', 'vocab-meaning'],
  ['q_voc_25', 'multiple-choice', 'B1', 'hydraulics', 'How should a mechanic search for a tiny high-pressure hydraulic oil leak?', mc('Hold a piece of cardboard near the hose', 'Press a bare finger onto the hose', 'Use a lit match', 'Hit the cylinder with a hammer'), ['a'], 'Bosimni tushirib, karton boʻlagi bilan tekshirish xavfsiz.', 'Never touch pressurized leaks; always use cardboard after relieving pressure.', 'Не касайтесь струи рукой — проверяйте картоном после сброса давления.', 'Qoʻl bilan tekshirish oʻta xavfli.', 'Use paper or cardboard safely.', 'Используйте картон, не руку.', 'vocab-meaning'],
  ['q_voc_26', 'multiple-choice', 'B1', 'hydraulics', 'When should an operator turn on the rear differential lock?', mc('Only while driving straight on muddy soil', 'While turning sharply at high road speed', 'Before opening the hood', 'Inside a small garage'), ['a'], 'Differensial blokirovkasi faqat loyda toʻgʻri yurishda yoqiladi.', 'Engage differential lock only when driving straight; unlock before turning.', 'Включайте блокировку только при движении по прямой на вязкой почве.', 'Burilishda oʻchiq boʻlishi shart.', 'Straight-line traction only.', 'Только по прямой.', 'vocab-meaning'],
  ['q_voc_27', 'fill-blank', 'A2', 'hydraulics', 'Wipe dust off the quick ___ before plugging an implement hose into the tractor.', undefined, ['coupler', 'couplers'], 'Tez ulagich mufta (quick coupler) toza boʻlishi kerak.', 'Keep quick couplers clean to prevent grit entering valves.', 'Протирайте быстросъёмную муфту перед подключением.', 'C harfi bilan boshlanadi (mufta).', 'Starts with "c...".', 'Быстросъёмная муфта.', 'vocab-meaning'],
  ['q_voc_28', 'multiple-choice', 'B1', 'hydraulics', 'Which shaft transfers rotary power from the tractor to a mower or baler?', mc('PTO shaft', 'steering axle', 'exhaust manifold', 'fuel separator'), ['a'], 'QQV (PTO shaft) aylanma quvvatni uzatadi.', 'The Power Take-Off (PTO) shaft drives rotary implements.', 'Вал отбора мощности (PTO) передаёт вращение орудию.', 'Power Take-Off qisqartmasi.', 'Stands for Power Take-Off.', 'Аббревиатура ВОМ на английском.', 'vocab-meaning'],
  ['q_voc_29', 'word-formation', 'B1', 'hydraulics', 'Fill in the noun form: Modern 4WD axles improve tractor ___ (TRACT) on wet clay.', undefined, ['traction'], 'Tortish kuchi / ilashish — traction.', 'Traction is the grip between tires and soil.', 'Сцепление с грунтом — traction.', '-tion qoʻshimchasi bilan tugaydi.', 'Ends with -tion.', 'Существительное от tract-.', 'spelling'],

  // Workshop Tools & Measurement (20)
  ['q_voc_30', 'multiple-choice', 'A2', 'tools', 'Which tool clicks when a bolt reaches its exact Newton-meter tightness spec?', mc('torque wrench', 'rubber mallet', 'grease gun', 'chisel'), ['a'], 'Dinamometrik moment kaliti (torque wrench) aniq Nm kuchini beradi.', 'A torque wrench tightens bolts accurately to Newton-meter specs.', 'Динамометрический ключ обеспечивает точный момент затяжки в Н·м.', 'Burovchi moment kaliti.', 'Measures tightening force in Nm.', 'Контролирует момент в Н·м.', 'vocab-meaning'],
  ['q_voc_31', 'multiple-choice', 'A2', 'tools', 'Which tool pumps thick lubricant into tractor hitch and axle bearings?', mc('grease gun', 'multimeter', 'vernier caliper', 'angle grinder'), ['a'], 'Moylash shpritsi (grease gun) podshipniklarga konsistent moy yuboradi.', 'A grease gun pushes lubricant through grease fittings.', 'Смазочный шприц нагнетает смазку через тавотницы.', 'Shprits soʻzi bilan bogʻliq.', 'Used on grease fittings.', 'Для пресс-маслёнок.', 'vocab-meaning'],
  ['q_voc_32', 'multiple-choice', 'A2', 'tools', 'Which instrument tests 12-volt battery charge and fuse continuity?', mc('multimeter', 'feeler gauge', 'torque wrench', 'wheel chock'), ['a'], 'Multimetr kuchlanish (volt) va zanjir butunligini oʻlchaydi.', 'A multimeter measures volts, ohms, and fuse continuity.', 'Мультиметр измеряет напряжение (В) и целостность цепи.', 'Elektr koʻrsatkichlarni oʻlchaydi.', 'Electrical diagnostic meter.', 'Электроизмерительный прибор.', 'vocab-meaning'],
  ['q_voc_33', 'multiple-choice', 'B1', 'tools', 'Which slim metal-blade gauge checks narrow valve clearance inside an engine?', mc('feeler gauge', 'hydraulic jack', 'ratchet handle', 'pipe wrench'), ['a'], 'Qalinlik shupi (feeler gauge) tor tirqishlarni oʻlchaydi.', 'A feeler gauge measures small gaps such as valve clearance.', 'Набор плоских щупов измеряет малые зазоры.', 'Yupqa plastinkali oʻlchagich.', 'Thin calibrated blades for gaps.', 'Тонкие пластины для зазоров.', 'vocab-meaning'],
  ['q_voc_34', 'matching', 'A2', 'tools', 'Match each measuring tool to what it measures: Vernier Caliper | Pressure Gauge | Multimeter | Torque Wrench.', [
    { id: 'Vernier Caliper', text: 'Shaft diameter (mm)' },
    { id: 'Pressure Gauge', text: 'Tire inflation (bar)' },
    { id: 'Multimeter', text: 'Battery charge (volts)' },
    { id: 'Torque Wrench', text: 'Bolt tension (Nm)' },
  ], ['Vernier Caliper::Shaft diameter (mm)', 'Pressure Gauge::Tire inflation (bar)', 'Multimeter::Battery charge (volts)', 'Torque Wrench::Bolt tension (Nm)'], 'Har bir oʻlchov asbobining birligi: mm, bar, volt, Nm.', 'Match mm, bar, volts, and Nm to their exact workshop instruments.', 'Соотнесите единицы мм, бар, вольт и Н·м с приборами.', 'Birliklarga qarang: mm, bar, V, Nm.', 'Match by unit symbol.', 'Ориентируйтесь по единицам.', 'vocab-meaning'],
  ['q_voc_35', 'fill-blank', 'A2', 'tools', 'Always place wheel ___ under tires before lifting a tractor axle with a jack.', undefined, ['chocks', 'chock'], 'Gʻildirak tirgaklari (wheel chocks) texnika siljib ketishining oldini oladi.', 'Wheel chocks block tires from rolling during jacking.', 'Противооткатные упоры (башмаки) предотвращают скатывание.', 'C harfi bilan boshlanadi.', 'Starts with "ch...".', 'Упоры под колёса по-английски.', 'vocab-meaning'],
  ['q_voc_36', 'true-false', 'A2', 'tools', 'It is safe to crawl under a tractor supported only by a hydraulic jack without axle stands.', TF_OPTS, ['false'], 'Notoʻgʻri: domkrat ostiga albatta mustahkam poʻlat tayanch stoyka qoʻyish kerak.', 'False — always place solid support stands under lifted axles.', 'Неверно: обязательно ставьте жёсткие страховочные стойки.', 'Xavfsizlik qoidasi.', 'Hydraulics can leak down.', 'Опора только на домкрат запрещена.', 'vocab-meaning'],

  // Maintenance & Safety (20)
  ['q_voc_37', 'multiple-choice', 'B1', 'maintenance', 'What does "bleed the fuel system" mean after changing a diesel fuel filter?', mc('Remove trapped air bubbles from the fuel lines', 'Paint the fuel tank green', 'Increase rear tire width', 'Empty the grain hopper'), ['a'], 'Havo pufakchalarini chiqarish — bleed the fuel system.', 'Bleeding removes trapped air locks so diesel flows smoothly.', 'Прокачка топливной системы удаляет воздушные пробки.', 'Tiqilgan havoni chiqarish.', 'Air locks block diesel injectors.', 'Удаление воздуха из магистрали.', 'vocab-meaning'],
  ['q_voc_38', 'multiple-choice', 'B1', 'maintenance', 'What does "top up the coolant reservoir" mean?', mc('Add coolant until it reaches the proper FULL line', 'Drain the whole radiator dry', 'Disconnect the alternator belt', 'Wash the tractor cab windows'), ['a'], 'Suyuqlikni meʼyorigacha qoʻshib toʻldirish — top up.', 'To top up means refilling a tank or reservoir up to the mark.', 'Долить жидкость до рабочей отметки.', 'Darajani toʻldirish.', 'Refill up to the mark.', 'Долить до уровня.', 'collocation'],
  ['q_voc_39', 'multiple-choice', 'B1', 'safety', 'Which PPE item protects mechanics against flying metal sparks when grinding?', mc('safety goggles', 'high-vis vest', 'rubber boots', 'ear plugs'), ['a'], 'Himoya koʻzoynagi (safety goggles) koʻzlarni uchqun va zarrachalardan asraydi.', 'Safety goggles seal around eyes to block grinding sparks.', 'Защитные очки предохраняют глаза от искр и стружки.', 'Koʻz himoyasi.', 'Eye protection.', 'Защита глаз.', 'vocab-meaning'],
  ['q_voc_40', 'multiple-choice', 'B1', 'safety', 'Which safety decal signal word warns of immediate death or catastrophic injury?', mc('DANGER', 'CAUTION', 'NOTE', 'NOTICE'), ['a'], 'DANGER (qizil belgi) hayot uchun bevosita va eng yuqori xavfni bildiradi.', 'DANGER marks the highest hazard level with immediate risk of death.', 'Знак DANGER обозначает смертельную опасность.', 'Qizil rangdagi eng jiddiy ogohlantirish.', 'Highest warning tier.', 'Высший уровень опасности.', 'vocab-meaning'],
  ['q_voc_41', 'ordering', 'B1', 'safety', 'Order the four Lockout/Tagout steps before clearing a jammed combine header:', [
    { id: 's1', text: 'Disengage the PTO and header drive' },
    { id: 's2', text: 'Turn off the engine and pocket the ignition key' },
    { id: 's3', text: 'Attach a warning tag to the steering wheel' },
    { id: 's4', text: 'Lower mechanical cylinder safety stops' },
  ], ['s1', 's2', 's3', 's4'], 'Avval quvvatni uzish, keyin dvigatelni oʻchirib kalitni olish, yorliq osish va tayanch tushirish kerak.', 'Disengage drive -> Stop & take key -> Tag wheel -> Lock safety stops.', 'Отключите привод -> Заглушите мотор и заберите ключ -> Повесьте бирку -> Опустите упоры.', 'Birinchi navbatda harakatni toʻxtating, oxirida mexanik tayanch qoʻying.', 'Shut drive off first; engage physical cylinder locks before touching stalks.', 'Сначала отключение привода, в конце механическая фиксация.', 'vocab-meaning'],
  ['q_voc_42', 'fill-blank', 'B1', 'safety', 'Always buckle your ___ belt inside any tractor equipped with a ROPS frame.', undefined, ['seat', 'safety'], 'Xavfsizlik kamari (seat belt) sizni ROPS himoya doirasi ichida ushlab turadi.', 'ROPS requires wearing your seat belt every ride.', 'Каркас ROPS работает только с пристёгнутым ремнём безопасности.', 'S harfi bilan boshlanadi.', 'Starts with "s...".', 'Ремень безопасности.', 'collocation'],

  // Field Ops, Crops, Precision Ag & Business (28)
  ['q_voc_43', 'drag-drop-label', 'B1', 'field-operations', 'Place the four Combine Harvester parts accurately [diagram:combine].', [
    { id: 'header', text: 'Cutting Header & Reel' },
    { id: 'threshing', text: 'Threshing Drum' },
    { id: 'grain-tank', text: 'Grain Tank' },
    { id: 'unloading-auger', text: 'Unloading Auger' },
  ], ['header', 'threshing', 'grain-tank', 'unloading-auger'], 'Jatka oldinda, yanchish barabani markazda, bunker tepada va shnek oʻngda.', 'Header cuts in front -> Threshing drum separates -> Tank stores -> Auger unloads.', 'Жатка спереди -> Барабан в центре -> Бункер сверху -> Шнек справа.', 'Don yoʻlini chapdan oʻngga kuzating.', 'Trace crop path from front to rear.', 'Проследите путь зерна спереди назад.', 'vocab-meaning'],
  ['q_voc_44', 'drag-drop-label', 'B1', 'field-operations', 'Label the Precision Seed Drill diagram [diagram:seeder].', [
    { id: 'hopper', text: 'Seed Hopper' },
    { id: 'metering', text: 'Metering Unit' },
    { id: 'furrow-opener', text: 'Furrow Opener' },
    { id: 'press-wheel', text: 'Press Wheel' },
  ], ['hopper', 'metering', 'furrow-opener', 'press-wheel'], 'Bunker tepada, miqdorlagich oʻrtada, soshnik egat ochadi va zichlovchi gʻildirak yopadi.', 'Hopper feeds -> Metering spaces -> Furrow opener cuts -> Press wheel firms soil.', 'Бункер -> Высевающий аппарат -> Сошник -> Прикатывающее колесо.', 'Urugʻ harakatini tepadan pastga kuzating.', 'Follow seeds from top hopper to soil.', 'От верхнего бункера к почве.', 'vocab-meaning'],
  ['q_voc_45', 'multiple-choice', 'B1', 'field-operations', 'Which technology smooths uneven fields for even flood or furrow irrigation?', mc('laser land leveling', 'baler tying', 'glow plug heating', 'spark arresting'), ['a'], 'Lazerli tekislash (laser land leveling) suv sarfini 20% gacha tejaydi.', 'Laser land leveling grades fields evenly to save irrigation water.', 'Лазерная планировка выравнивает рельеф поля для экономии воды.', 'Lazer yordamida yer tekislash.', 'Uses a laser transmitter and scraper.', 'Использует лазер и скрепер.', 'vocab-meaning'],
  ['q_voc_46', 'multiple-choice', 'B1', 'crops', 'Above what safe moisture level does stored wheat usually need a grain dryer?', mc('14 percent', '2 percent', '0.5 percent', '80 percent'), ['a'], '14% dan yuqori namlikdagi don silosda mogʻorlamasligi uchun quritiladi.', 'Grain above ~14% moisture must be dried to prevent heating and mold.', 'Зерно влажностью выше 14% необходимо сушить во избежание порчи.', 'Oʻn toʻrt foiz chegarasi.', 'Fourteen percent.', 'Четырнадцать процентов.', 'vocab-meaning'],
  ['q_voc_47', 'multiple-choice', 'B1', 'precision-ag', 'What does an RTK base station provide for tractor GPS auto-steer?', mc('Centimeter-level row accuracy', 'Higher exhaust smoke', 'Manual gear oil heating', 'Wider plough shares'), ['a'], 'RTK tayanch stansiyasi ±2 sm gacha aniq yoʻnaltirish beradi.', 'RTK corrections sharpen GPS auto-steer to ±2 cm.', 'Базовая станция RTK даёт точность ведения до 2 см.', 'Santimetr aniqlik.', 'Two-centimeter precision.', 'Сантиметровая точность.', 'vocab-meaning'],
  ['q_voc_48', 'multiple-choice', 'B1', 'precision-ag', 'What shuts off sprayer nozzles automatically when passing over already-sprayed zones?', mc('section control', 'differential lock', 'flywheel', 'dipstick'), ['a'], 'Avtomatik seksiya boshqaruvi (section control) takroriy purkashning oldini oladi.', 'Section control shuts off boom sections or seed rows over overlap.', 'Посекционное отключение отключает форсунки на перекрытых участках.', 'Seksiyalar boʻyicha oʻchirish.', 'Boom shutoff automation.', 'Отключение секций штанги.', 'vocab-meaning'],
  ['q_voc_49', 'multiple-choice', 'B1', 'precision-ag', 'Which drone index uses red and infrared light to highlight dry or stressed crop zones?', mc('NDVI', 'RPM', 'ROPS', 'Nm'), ['a'], 'NDVI (vegetatsiya indeksi) ekin sogʻlomligini koʻrsatadi.', 'NDVI maps crop vigor using reflected red and near-infrared light.', 'Индекс NDVI оценивает состояние посевов.', 'Oʻsimlik holati indeksi.', 'Vegetation index.', 'Вегетационный индекс.', 'vocab-meaning'],
  ['q_voc_50', 'multiple-choice', 'B1', 'business', 'Which code from the parts catalog guarantees you order the exact OEM filter?', mc('part number', 'bar pressure', 'seeding rate', 'hectare count'), ['a'], 'Artikul / qism raqami (part number) aniq ehtiyot qismni belgilaydi.', 'Always specify the exact OEM part number when ordering spares.', 'Точный каталожный номер (part number) гарантирует нужную деталь.', 'Katalogdagi qism kodi.', 'Unique catalog item code.', 'Уникальный код в каталоге.', 'vocab-meaning'],
  ['q_voc_51', 'multiple-choice', 'B1', 'business', 'What do you ask a dealership to send before confirming a large spare-parts purchase?', mc('a written price quote', 'a soil compaction map', 'an unshielded PTO shaft', 'loose wheel nuts'), ['a'], 'Xarid oldidan rasmiy narx taklifi (price quote) soʻraladi.', 'Request a written price quote showing unit prices and delivery terms.', 'Запросите письменное коммерческое предложение (price quote) до заказа.', 'Narx taklifi.', 'Official cost estimate.', 'Коммерческое предложение.', 'vocab-meaning'],
  ['q_voc_52', 'word-formation', 'B1', 'precision-ag', 'Fill in the noun: Smart telemetry reduces unexpected machine ___ (DOWNTIME / DOWN).', undefined, ['downtime'], 'Ishdan toʻxtab qolish vaqti — downtime.', 'Downtime is lost hours while a machine sits broken.', 'Время простоя техники — downtime.', 'Bitta qoʻshma soʻz.', 'Single compound noun.', 'Одно сложное слово.', 'vocab-meaning'],
  ['q_voc_53', 'dictation', 'A2', 'machines', 'Listen carefully and type the exact technical phrase you hear.', undefined, ['hydraulic pump'], 'Gidravlik nasos — hydraulic pump.', 'Exact spelling: hydraulic pump.', 'Правильное написание: hydraulic pump.', 'Ikki soʻz: h... p...', 'Two words: h... p...', 'Два слова: h... p...', 'spelling', 'hydraulic pump'],
  ['q_voc_54', 'dictation', 'B1', 'precision-ag', 'Listen carefully and type the exact technical phrase you hear.', undefined, ['precision agriculture'], 'Aniq dehqonchilik — precision agriculture.', 'Exact spelling: precision agriculture.', 'Правильное написание: precision agriculture.', 'Ikki soʻz: p... a...', 'Two words: p... a...', 'Два слова: p... a...', 'spelling', 'precision agriculture'],
];

export const VOCAB_BANK_QUESTIONS: Question[] = buildVocabQs(VOCAB_ROWS);
