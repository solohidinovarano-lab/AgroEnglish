import type { LocalizedText } from '@/src/types';

export interface MachineHotspot {
  id: string;
  labelEn: string;
  translation: LocalizedText;
  fact: LocalizedText;
  x: number;
  y: number;
}

export interface MachineDiagramSpec {
  id: 'tractor' | 'combine' | 'engine' | 'hydraulics' | 'seeder';
  title: LocalizedText;
  hotspots: MachineHotspot[];
}

export const MACHINE_DIAGRAMS: MachineDiagramSpec[] = [
  {
    id: 'tractor',
    title: {
      uz: 'Gʻildirakli traktor tuzilishi',
      en: 'Utility Farm Tractor Anatomy',
      ru: 'Устройство колёсного трактора',
    },
    hotspots: [
      {
        id: 'cab',
        labelEn: 'Operator Cab (ROPS)',
        translation: { uz: 'Operator kabinasi (ROPS)', en: 'Operator Cab (ROPS)', ru: 'Кабина оператора (ROPS)' },
        fact: {
          uz: 'ROPS agʻdarilishdan himoyalovchi karkasni anglatadi.',
          en: 'ROPS stands for Roll-Over Protective Structure, protecting the driver.',
          ru: 'ROPS — каркас безопасности при опрокидывании.',
        },
        x: 195,
        y: 68,
      },
      {
        id: 'hood',
        labelEn: 'Engine Hood',
        translation: { uz: 'Dvigatel kapoti', en: 'Engine Hood', ru: 'Капот двигателя' },
        fact: {
          uz: 'Kaput ostida dizel dvigatel, radiator va havo filtri joylashadi.',
          en: 'Protects the diesel engine, cooling radiator, and air intake filter.',
          ru: 'Закрывает дизельный двигатель, радиатор и воздушный фильтр.',
        },
        x: 105,
        y: 96,
      },
      {
        id: 'exhaust',
        labelEn: 'Exhaust Stack',
        translation: { uz: 'Chiqindi gaz trubasi', en: 'Exhaust Stack', ru: 'Выхлопная труба' },
        fact: {
          uz: 'Chiqindi gazlarni operator nafas olish zonasidan yuqoriga chiqaradi.',
          en: 'Routes exhaust gases up and away from the operator cab.',
          ru: 'Отводит отработавшие газы вверх от кабины оператора.',
        },
        x: 138,
        y: 52,
      },
      {
        id: 'front-wheel',
        labelEn: 'Front Steering Wheel',
        translation: { uz: 'Old boshqaruv gʻildiragi', en: 'Front Steering Wheel', ru: 'Переднее рулевое колесо' },
        fact: {
          uz: 'Burilish va old oʻqqa yukni taqsimlash uchun xizmat qiladi.',
          en: 'Steers the tractor and supports front axle traction on 4WD models.',
          ru: 'Обеспечивает поворот и тягу переднего моста (на 4WD).',
        },
        x: 92,
        y: 162,
      },
      {
        id: 'rear-wheel',
        labelEn: 'Rear Drive Tire',
        translation: { uz: 'Orqa yetakchi shina', en: 'Rear Drive Tire', ru: 'Заднее ведущее колесо' },
        fact: {
          uz: 'Toʻgʻri shina bosimi tuproq zichlanishini kamaytiradi va yoqilgʻini tejaydi.',
          en: 'Correct tire pressure reduces soil compaction and saves fuel.',
          ru: 'Правильное давление в шинах снижает уплотнение почвы и экономит топливо.',
        },
        x: 222,
        y: 152,
      },
      {
        id: 'three-point',
        labelEn: 'Three-Point Hitch & PTO',
        translation: { uz: 'Uch nuqtali osma va QQV', en: 'Three-Point Hitch & PTO', ru: 'Трёхточечная навеска и ВОМ' },
        fact: {
          uz: 'Plug, seyalka va purkagichlarni ulash hamda quvvat uzatish uchun ishlatiladi.',
          en: 'Attaches implements like ploughs and transfers rotary power via PTO.',
          ru: 'Служит для навески орудий и передачи крутящего момента через ВОМ.',
        },
        x: 288,
        y: 142,
      },
    ],
  },
  {
    id: 'engine',
    title: {
      uz: 'Dizel dvigateli tizimi',
      en: 'Diesel Engine Key Components',
      ru: 'Основные узлы дизельного двигателя',
    },
    hotspots: [
      {
        id: 'air-filter',
        labelEn: 'Air Filter',
        translation: { uz: 'Havo filtri', en: 'Air Filter', ru: 'Воздушный фильтр' },
        fact: {
          uz: 'Changli dalada dvigatelni abraziv yeyilishdan himoya qiladi.',
          en: 'Traps dust in dry fields before air enters the combustion chamber.',
          ru: 'Задерживает пыль в поле до попадания воздуха в цилиндры.',
        },
        x: 74,
        y: 72,
      },
      {
        id: 'radiator',
        labelEn: 'Cooling Radiator',
        translation: { uz: 'Sovutish radiatori', en: 'Cooling Radiator', ru: 'Радиатор охлаждения' },
        fact: {
          uz: 'Qizib ketishning oldini olish uchun qoldiqlardan toza saqlanishi kerak.',
          en: 'Must be kept free of chaff and dust to prevent engine overheating.',
          ru: 'Нужно регулярно очищать от половы и пыли во избежание перегрева.',
        },
        x: 155,
        y: 66,
      },
      {
        id: 'injector',
        labelEn: 'Fuel Injector',
        translation: { uz: 'Yoqilgʻi forsunkasi', en: 'Fuel Injector', ru: 'Топливная форсунка' },
        fact: {
          uz: 'Yoqilgʻini yuqori bosim ostida mayda tomchilab purkaydi.',
          en: 'Sprays atomized diesel fuel into the cylinder under high pressure.',
          ru: 'Распыляет дизельное топливо в цилиндр под высоким давлением.',
        },
        x: 240,
        y: 74,
      },
      {
        id: 'oil-pan',
        labelEn: 'Oil Sump & Dipstick',
        translation: { uz: 'Moy karteri va shchup', en: 'Oil Sump & Dipstick', ru: 'Масляный картер и щуп' },
        fact: {
          uz: 'Har smenadan oldin moy darajasi tekis joyda oʻlchanadi.',
          en: 'Check oil level on level ground before every daily shift.',
          ru: 'Уровень масла проверяют на ровной площадке перед каждой сменой.',
        },
        x: 185,
        y: 162,
      },
    ],
  },
  {
    id: 'hydraulics',
    title: {
      uz: 'Gidravlik tizim sxemasi',
      en: 'Hydraulic System Circuit',
      ru: 'Схема гидросистемы',
    },
    hotspots: [
      {
        id: 'reservoir',
        labelEn: 'Hydraulic Reservoir',
        translation: { uz: 'Gidrobak (rezervuar)', en: 'Hydraulic Reservoir', ru: 'Гидробак' },
        fact: {
          uz: 'Ishchi suyuqlikni saqlaydi va sovutishga yordam beradi.',
          en: 'Stores hydraulic fluid and allows air bubbles to escape.',
          ru: 'Хранит рабочую жидкость и помогает её охлаждению.',
        },
        x: 72,
        y: 120,
      },
      {
        id: 'pump',
        labelEn: 'Hydraulic Pump',
        translation: { uz: 'Gidronasos', en: 'Hydraulic Pump', ru: 'Гидронасос' },
        fact: {
          uz: 'Mexanik energiyani gidravlik oqimga aylantiradi.',
          en: 'Converts engine mechanical power into pressurized fluid flow.',
          ru: 'Преобразует механическую энергию двигателя в поток жидкости.',
        },
        x: 145,
        y: 120,
      },
      {
        id: 'valve',
        labelEn: 'Control Valve',
        translation: { uz: 'Taqsimlagich klapan', en: 'Control Valve', ru: 'Гидрораспределитель' },
        fact: {
          uz: 'Yogʻ oqimini silindrga yoʻnaltiradi yoki neytralda ushlab turadi.',
          en: 'Directs pressurized oil to extend or retract the cylinder.',
          ru: 'Направляет поток масла к гидроцилиндру на подъём или опускание.',
        },
        x: 215,
        y: 95,
      },
      {
        id: 'cylinder',
        labelEn: 'Hydraulic Cylinder',
        translation: { uz: 'Gidrosilindr', en: 'Hydraulic Cylinder', ru: 'Гидроцилиндр' },
        fact: {
          uz: 'Porshen yordamida ogʻir osma qurollarni koʻtaradi.',
          en: 'Creates linear force to lift heavy implements smoothly.',
          ru: 'Создаёт линейное усилие для плавного подъёма тяжёлых орудий.',
        },
        x: 280,
        y: 120,
      },
    ],
  },
  {
    id: 'combine',
    title: {
      uz: 'Gʻalla kombayni tugunlari',
      en: 'Combine Harvester Flow',
      ru: 'Узлы зерноуборочного комбайна',
    },
    hotspots: [
      {
        id: 'header',
        labelEn: 'Cutting Header & Reel',
        translation: { uz: 'Oʻrish apparati (jatka)', en: 'Cutting Header & Reel', ru: 'Жатка и мотовило' },
        fact: {
          uz: 'Ekin poyalarini kesib, ichki shnekka uzatadi.',
          en: 'Cuts the standing crop and feeds stalks evenly into the auger.',
          ru: 'Срезает стебли и подаёт массу к шнеку жатки.',
        },
        x: 68,
        y: 145,
      },
      {
        id: 'threshing',
        labelEn: 'Threshing Drum',
        translation: { uz: 'Yanchish barabani', en: 'Threshing Drum', ru: 'Молотильный барабан' },
        fact: {
          uz: 'Donni boshoqdan zarba va ishqalanish orqali ajratadi.',
          en: 'Separates grain kernels from stalks and husks.',
          ru: 'Отделяет зерно от колосьев и стеблей.',
        },
        x: 162,
        y: 112,
      },
      {
        id: 'grain-tank',
        labelEn: 'Grain Tank',
        translation: { uz: 'Don bunkeri', en: 'Grain Tank', ru: 'Зерновой бункер' },
        fact: {
          uz: 'Tozalangan donni tushirishgacha vaqtincha saqlaydi.',
          en: 'Holds clean grain until it is unloaded into a trailer.',
          ru: 'Накапливает чистое зерно до выгрузки в прицеп.',
        },
        x: 215,
        y: 78,
      },
      {
        id: 'unloading-auger',
        labelEn: 'Unloading Auger',
        translation: { uz: 'Tushirish shnegi', en: 'Unloading Auger', ru: 'Выгрузной шнек' },
        fact: {
          uz: 'Donni harakat vaqtida ham yuk mashinasiga uzatishi mumkin.',
          en: 'Transfers grain from the tank into a grain cart or truck.',
          ru: 'Выгружает зерно из бункера в кузов или прицеп-перегрузчик.',
        },
        x: 278,
        y: 65,
      },
    ],
  },
  {
    id: 'seeder',
    title: {
      uz: 'Aniq seyalka tuzilishi',
      en: 'Precision Seed Drill Parts',
      ru: 'Устройство сеялки точного высева',
    },
    hotspots: [
      {
        id: 'hopper',
        labelEn: 'Seed Hopper',
        translation: { uz: 'Urugʻlik bunkeri', en: 'Seed Hopper', ru: 'Семенной бункер' },
        fact: {
          uz: 'Urugʻ va oʻgʻitni quruq holda saqlab beradi.',
          en: 'Holds seeds dry and feeds them to the metering unit.',
          ru: 'Хранит семена и подаёт их к высевающему аппарату.',
        },
        x: 120,
        y: 75,
      },
      {
        id: 'metering',
        labelEn: 'Metering Unit',
        translation: { uz: 'Miqdorlovchi apparat', en: 'Metering Unit', ru: 'Высевающий аппарат' },
        fact: {
          uz: 'Har gektarga belgilangan ekish meʼyorini aniq boshqaradi.',
          en: 'Controls exact seed spacing and seeding rate per hectare.',
          ru: 'Точно дозирует норму высева семян на гектар.',
        },
        x: 168,
        y: 120,
      },
      {
        id: 'furrow-opener',
        labelEn: 'Furrow Opener',
        translation: { uz: 'Egatcha ochgich (soshnik)', en: 'Furrow Opener', ru: 'Сошник' },
        fact: {
          uz: 'Tuproqda bir tekis chuqurlikdagi ariqcha ochadi.',
          en: 'Cuts a narrow furrow at a consistent planting depth.',
          ru: 'Формирует борозду заданной глубины заделки семян.',
        },
        x: 215,
        y: 160,
      },
      {
        id: 'press-wheel',
        labelEn: 'Press Wheel',
        translation: { uz: 'Zichlovchi gʻildirak', en: 'Press Wheel', ru: 'Прикатывающее колесо' },
        fact: {
          uz: 'Urugʻni tuproq bilan yaxshi tutashtirib, namlikni saqlaydi.',
          en: 'Firms soil over the seed to ensure moisture contact.',
          ru: 'Прикатывает почву над семенем для лучшего контакта с влагой.',
        },
        x: 274,
        y: 162,
      },
    ],
  },
];

export function MachineSvgCanvas({
  diagramId,
  activeHotspotId,
  onSelectHotspot,
}: {
  diagramId: MachineDiagramSpec['id'];
  activeHotspotId?: string;
  onSelectHotspot?: (hotspot: MachineHotspot) => void;
}) {
  const spec = MACHINE_DIAGRAMS.find((m) => m.id === diagramId) ?? MACHINE_DIAGRAMS[0]!;

  return (
    <svg
      viewBox="0 0 340 210"
      className="w-full rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
      role="img"
      aria-label={spec.title.en}
    >
      {/* Subtle blueprint grid */}
      <defs>
        <pattern id={`grid-${diagramId}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            className="stroke-slate-200/70 dark:stroke-slate-800/80"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="340" height="210" fill={`url(#grid-${diagramId})`} />

      {/* Ground line */}
      <line x1="16" y1="184" x2="324" y2="184" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />

      {diagramId === 'tractor' && (
        <g>
          {/* Exhaust */}
          <rect x="132" y="42" width="10" height="44" rx="4" className="fill-slate-600 dark:fill-slate-400" />
          {/* Engine hood */}
          <rect x="74" y="82" width="96" height="44" rx="10" fill="#16A34A" />
          {/* Cab */}
          <rect x="166" y="44" width="66" height="66" rx="10" fill="#15803D" />
          <rect x="174" y="52" width="50" height="36" rx="6" fill="#38BDF8" fillOpacity="0.45" stroke="#E2E8F0" strokeWidth="2" />
          {/* Chassis */}
          <rect x="84" y="122" width="172" height="22" rx="6" className="fill-slate-700 dark:fill-slate-500" />
          {/* Three-point hitch */}
          <path d="M256 126 L296 140 L256 154" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Wheels */}
          <circle cx="94" cy="158" r="24" fill="#0F172A" stroke="#F59E0B" strokeWidth="5" />
          <circle cx="94" cy="158" r="9" fill="#94A3B8" />
          <circle cx="222" cy="148" r="34" fill="#0F172A" stroke="#F59E0B" strokeWidth="6" />
          <circle cx="222" cy="148" r="13" fill="#94A3B8" />
        </g>
      )}

      {diagramId === 'engine' && (
        <g>
          <rect x="50" y="52" width="230" height="110" rx="14" className="fill-slate-200 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="2" />
          <rect x="58" y="58" width="44" height="32" rx="6" fill="#2563EB" />
          <rect x="128" y="48" width="54" height="58" rx="6" fill="#0EA5E9" />
          <rect x="214" y="56" width="48" height="38" rx="6" fill="#F59E0B" />
          <rect x="108" y="138" width="144" height="34" rx="8" fill="#16A34A" />
        </g>
      )}

      {diagramId === 'hydraulics' && (
        <g>
          <rect x="44" y="92" width="56" height="56" rx="8" fill="#2563EB" />
          <line x1="100" y1="120" x2="128" y2="120" stroke="#F59E0B" strokeWidth="5" />
          <circle cx="148" cy="120" r="20" fill="#16A34A" />
          <path d="M168 120 L195 120 L195 95 L235 95" fill="none" stroke="#F59E0B" strokeWidth="5" />
          <rect x="195" y="78" width="42" height="34" rx="6" fill="#7C3AED" />
          <line x1="237" y1="95" x2="255" y2="120" stroke="#F59E0B" strokeWidth="5" />
          <rect x="255" y="106" width="52" height="28" rx="6" fill="#0EA5E9" />
        </g>
      )}

      {diagramId === 'combine' && (
        <g>
          <path d="M40 132 L94 120 L94 162 L40 162 Z" fill="#F59E0B" />
          <rect x="94" y="76" width="150" height="72" rx="12" fill="#16A34A" />
          <circle cx="162" cy="112" r="20" fill="#0F172A" stroke="#F8FAFC" strokeWidth="3" />
          <rect x="188" y="58" width="56" height="34" rx="6" fill="#22C55E" />
          <path d="M230 72 L302 58" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
          <circle cx="136" cy="158" r="24" fill="#0F172A" stroke="#F59E0B" strokeWidth="5" />
          <circle cx="222" cy="162" r="18" fill="#0F172A" stroke="#F59E0B" strokeWidth="4" />
        </g>
      )}

      {diagramId === 'seeder' && (
        <g>
          <polygon points="84,54 160,54 146,104 98,104" fill="#16A34A" />
          <rect x="96" y="108" width="174" height="14" rx="4" className="fill-slate-600 dark:fill-slate-400" />
          <circle cx="168" cy="120" r="16" fill="#2563EB" />
          <path d="M198 122 L222 176 L236 168" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="274" cy="162" r="18" fill="#0F172A" stroke="#16A34A" strokeWidth="5" />
        </g>
      )}

      {/* Interactive Hotspot Pins */}
      {spec.hotspots.map((spot, idx) => {
        const active = spot.id === activeHotspotId;
        return (
          <g
            key={spot.id}
            transform={`translate(${spot.x}, ${spot.y})`}
            onClick={() => onSelectHotspot?.(spot)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={spot.labelEn}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectHotspot?.(spot);
              }
            }}
          >
            <circle
              r={active ? 14 : 11}
              fill={active ? '#F59E0B' : '#2563EB'}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="700"
            >
              {idx + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
