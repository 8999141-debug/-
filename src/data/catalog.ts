export type StyleId = 'minimalism' | 'scandinavian' | 'european' | 'classic';
export type TierId = 'prefinished' | 'turnkey';
export type SizeArea = 58 | 84 | 114 | 142;

export interface ArchitecturalStyle {
  id: StyleId;
  code: string;
  name: string;
  image: string;
  alt: string;
  roofSpec: string;
  facadeSpec: string;
  glazingSpec: string;
  note: string;
}

export interface HouseSize {
  area: SizeArea;
  basePrice: number;
  turnkeyAdd: number;
  bedrooms: string;
  bathrooms: number;
  footprint: string;
  ceiling: string;
}

export interface InteriorCapsule {
  id: string;
  name: string;
  palette: [string, string, string];
  summary: string;
}

export interface SerialModel {
  code: string;
  name: string;
  styleId: StyleId;
  sizePreset: SizeArea;
  exactArea: number;
  bedrooms: number;
  bathrooms: number;
  terraceArea: number;
  buildDays: number;
  priceBase: number;
}

export interface LedgerLine {
  index: string;
  label: string;
  amount: number;
}

export interface InspectionInstrument {
  id: string;
  code: string;
  name: string;
  target: string;
  vetoRule: string;
  stage: string;
}

export interface AuditCategory {
  id: string;
  title: string;
  shortTitle: string;
  items: string[];
}

export interface AuditRequestRecord {
  id: string;
  createdAt: string;
  cadastralOrDistrict: string;
  phone: string;
  styleName: string;
  area: SizeArea;
  tierLabel: string;
  capsuleName: string | null;
  totalPrice: number;
  monthlyPayment: number;
  checklistDone: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_nordic_house_1798494870902.jpg';

export const ARCHITECTURAL_STYLES: ArchitecturalStyle[] = [
  {
    id: 'minimalism',
    code: 'СТИЛЬ 01',
    name: 'Минимализм',
    image: '/src/assets/images/style_minimalism_1798494871571.jpg',
    alt: 'Одноэтажный дом в стиле Минимализм с плоской кровлей и панорамным остеклением',
    roofSpec: 'Плоская ПВХ-мембрана',
    facadeSpec: 'Минеральная штукатурка + графит',
    glazingSpec: 'Алюминиевый профиль 78 мм',
    note: 'Чистая горизонталь, скрытые водостоки и угловая терраса под навесом.',
  },
  {
    id: 'scandinavian',
    code: 'СТИЛЬ 02',
    name: 'Скандинавский',
    image: '/src/assets/images/style_scandinavian_1798494872172.jpg',
    alt: 'Одноэтажный дом в Скандинавском стиле с вертикальной лиственницей и фальцевой кровлей',
    roofSpec: 'Клик-фальц матовый графит',
    facadeSpec: 'Вертикальная лиственница 20 мм',
    glazingSpec: 'Двухкамерный стеклопакет Аргон',
    note: 'Двускатная геометрия без свесов, вентфасад и сухая терраса из лиственницы.',
  },
  {
    id: 'european',
    code: 'СТИЛЬ 03',
    name: 'Европейский',
    image: '/src/assets/images/style_european_1798494872093.jpg',
    alt: 'Одноэтажный дом в Европейском стиле с тёплой штукатуркой и базальтовым цоколем',
    roofSpec: 'Низкий уклон, плоская черепица',
    facadeSpec: 'Тёплый беж + базальтовый цоколь',
    glazingSpec: 'Портальное остекление в пол',
    note: 'Сдержанные пропорции, защита цоколя камнем и Г-образный приватный двор.',
  },
  {
    id: 'classic',
    code: 'СТИЛЬ 04',
    name: 'Классика',
    image: '/src/assets/images/style_classic_1798494872944.jpg',
    alt: 'Одноэтажный дом в стиле Классика с симметричным фасадом и крыльцом',
    roofSpec: 'Вальмовый фальц RAL 7024',
    facadeSpec: 'Алебастровая штукатурка + молдинг',
    glazingSpec: 'Шпроссы, профиль 82 мм',
    note: 'Симметричный главный фасад, защищённое входное крыльцо и вневременный масштаб.',
  },
];

export const HOUSE_SIZES: HouseSize[] = [
  {
    area: 58,
    basePrice: 5360000,
    turnkeyAdd: 1060000,
    bedrooms: '1–2 спальни',
    bathrooms: 1,
    footprint: '6.6 × 10.4 м',
    ceiling: '3.0 м',
  },
  {
    area: 84,
    basePrice: 6420000,
    turnkeyAdd: 1530000,
    bedrooms: '2 спальни',
    bathrooms: 2,
    footprint: '8.4 × 12.2 м',
    ceiling: '3.1 м',
  },
  {
    area: 114,
    basePrice: 8650000,
    turnkeyAdd: 2080000,
    bedrooms: '3 спальни',
    bathrooms: 2,
    footprint: '9.6 × 14.8 м',
    ceiling: '3.2 м',
  },
  {
    area: 142,
    basePrice: 10940000,
    turnkeyAdd: 2590000,
    bedrooms: '3–4 спальни',
    bathrooms: 3,
    footprint: '10.8 × 16.5 м',
    ceiling: '3.3 м',
  },
];

export const INTERIOR_CAPSULES: InteriorCapsule[] = [
  {
    id: 'scandi-linen',
    name: 'Сканди Лён',
    palette: ['#EAE5DC', '#C8BDAE', '#3A3B3D'],
    summary: 'Белёный дуб, матовая стена слоновой кости, чёрная фурнитура.',
  },
  {
    id: 'nordic-graphite',
    name: 'Нордик Графит',
    palette: ['#D9DADB', '#5A5F66', '#1C1E22'],
    summary: 'Керамогранит бетон, тёплая рейка, графитовые треки и двери.',
  },
  {
    id: 'warm-oak',
    name: 'Тёплый Дуб',
    palette: ['#E6DDD0', '#B38E68', '#4A3C2F'],
    summary: 'Инженерная доска медовый дуб, песочные обои под покраску, латунь.',
  },
  {
    id: 'minimal-stone',
    name: 'Минимал Стоун',
    palette: ['#F0EFEA', '#B8B5AD', '#2D3136'],
    summary: 'Травертин, скрытые плинтусы, бесшовные потолки, нейтральный свет.',
  },
];

export const SERIAL_MODELS: SerialModel[] = [
  { code: 'М15-058-S', name: 'Норд 58', styleId: 'scandinavian', sizePreset: 58, exactArea: 58, bedrooms: 1, bathrooms: 1, terraceArea: 14, buildDays: 75, priceBase: 5360000 },
  { code: 'М15-064-M', name: 'Квадрат 64', styleId: 'minimalism', sizePreset: 58, exactArea: 64, bedrooms: 2, bathrooms: 1, terraceArea: 16, buildDays: 78, priceBase: 5580000 },
  { code: 'М15-072-E', name: 'Двор 72', styleId: 'european', sizePreset: 58, exactArea: 72, bedrooms: 2, bathrooms: 1, terraceArea: 18, buildDays: 82, priceBase: 5920000 },
  { code: 'М15-078-C', name: 'Портик 78', styleId: 'classic', sizePreset: 84, exactArea: 78, bedrooms: 2, bathrooms: 1, terraceArea: 15, buildDays: 84, priceBase: 6180000 },
  { code: 'М15-084-S', name: 'Фьорд 84', styleId: 'scandinavian', sizePreset: 84, exactArea: 84, bedrooms: 2, bathrooms: 2, terraceArea: 22, buildDays: 88, priceBase: 6420000 },
  { code: 'М15-088-M', name: 'Моно 88', styleId: 'minimalism', sizePreset: 84, exactArea: 88, bedrooms: 2, bathrooms: 2, terraceArea: 24, buildDays: 90, priceBase: 6690000 },
  { code: 'М15-096-E', name: 'Линия 96', styleId: 'european', sizePreset: 84, exactArea: 96, bedrooms: 3, bathrooms: 2, terraceArea: 22, buildDays: 95, priceBase: 7280000 },
  { code: 'М15-102-C', name: 'Павильон 102', styleId: 'classic', sizePreset: 114, exactArea: 102, bedrooms: 3, bathrooms: 2, terraceArea: 20, buildDays: 98, priceBase: 7740000 },
  { code: 'М15-110-S', name: 'Лес 110', styleId: 'scandinavian', sizePreset: 114, exactArea: 110, bedrooms: 3, bathrooms: 2, terraceArea: 28, buildDays: 102, priceBase: 8360000 },
  { code: 'М15-114-M', name: 'Куб 114', styleId: 'minimalism', sizePreset: 114, exactArea: 114, bedrooms: 3, bathrooms: 2, terraceArea: 30, buildDays: 105, priceBase: 8650000 },
  { code: 'М15-120-E', name: 'Терраса 120', styleId: 'european', sizePreset: 114, exactArea: 120, bedrooms: 3, bathrooms: 2, terraceArea: 32, buildDays: 108, priceBase: 9120000 },
  { code: 'М15-126-C', name: 'Усадьба 126', styleId: 'classic', sizePreset: 142, exactArea: 126, bedrooms: 3, bathrooms: 2, terraceArea: 26, buildDays: 112, priceBase: 9680000 },
  { code: 'М15-134-S', name: 'Хвоя 134', styleId: 'scandinavian', sizePreset: 142, exactArea: 134, bedrooms: 4, bathrooms: 2, terraceArea: 34, buildDays: 116, priceBase: 10310000 },
  { code: 'М15-142-M', name: 'Горизонт 142', styleId: 'minimalism', sizePreset: 142, exactArea: 142, bedrooms: 4, bathrooms: 3, terraceArea: 38, buildDays: 120, priceBase: 10940000 },
  { code: 'М15-148-E', name: 'Контур 148', styleId: 'european', sizePreset: 142, exactArea: 148, bedrooms: 4, bathrooms: 3, terraceArea: 42, buildDays: 124, priceBase: 11480000 },
];

export const INSPECTION_INSTRUMENTS: InspectionInstrument[] = [
  {
    id: 'moisture',
    code: '01',
    name: 'Влагомер',
    target: '10–12% влажность бруса',
    vetoRule: 'Партия сухой строганой доски >12% бракуется и не допускается к сборке.',
    stage: 'Этап 03 · Силовой каркас',
  },
  {
    id: 'pressure',
    code: '02',
    name: 'Опрессовка',
    target: '6 бар в течение 24 часов',
    vetoRule: 'Падение давления >0.1 бар блокирует заливку стяжки и закрытие стен.',
    stage: 'Этап 07 · Стальные трубы',
  },
  {
    id: 'thermal',
    code: '03',
    name: 'Тепловизор',
    target: 'ΔT ≤ 2.0 °C на стыках',
    vetoRule: 'Любой мостик холода по углам и откосам устраняется до предчистовой.',
    stage: 'Этап 04 · Контур 225 мм',
  },
  {
    id: 'blower',
    code: '04',
    name: 'Аэродверь',
    target: 'n50 ≤ 1.5 ч⁻¹ кратность',
    vetoRule: 'Без протокола герметичности контура транш с эскроу не раскрывается.',
    stage: 'Этап 09 · Перед передачей',
  },
];

export const AUDIT_CHECKLIST: AuditCategory[] = [
  {
    id: 'geology',
    title: '01. Геология и рельеф',
    shortTitle: 'Геология',
    items: [
      'Выполнено минимум 2 скважины бурения глубиной от 6 м',
      'Определён уровень грунтовых вод в весенний пик',
      'Проверена глубина промерзания и пучинистость грунта',
      'Исключён насыпной или заторфованный слой под пятном застройки',
      'Перепад высот на пятне 10×17 м не превышает 1.2 м',
      'Отсутствуют карстовые воронки и оползневые уклоны',
      'Зафиксирован путь естественного стока талых вод',
      'Проверена необходимость кольцевого пристенного дренажа',
      'Оценена несущая способность грунта под выбранный фундамент',
      'Определена точка сброса очищенной воды из ЛОС',
    ],
  },
  {
    id: 'utilities',
    title: '02. Инженерия и сети',
    shortTitle: 'Сети',
    items: [
      'Подтверждена выделенная мощность электросети от 15 кВт (380 В)',
      'Зафиксировано расстояние до опоры и тип ввода (СИП / кабель)',
      'Определена глубина водоносного горизонта под скважину',
      'Проверено наличие центрального водопровода и точка врезки',
      'Выполнена оценка наличия магистрального газа по границе',
      'Заложена трасса канализации с соблюдением уклона 2 см/м',
      'Проверена охранная зона ЛЭП, кабелей связи и газопроводов',
      'Учтено место для резервного генератора или аккумулятора',
      'Подтверждено покрытие оптоволоконного интернета / 4G',
      'Определено место ввода гильз под котельную и террасу',
    ],
  },
  {
    id: 'legal',
    title: '03. Право и ЗОУИТ',
    shortTitle: 'Право',
    items: [
      'Выписка ЕГРН подтверждает статус ИЖС или ЛПХ в границах НП',
      'Выполнено межевание с точными координатами поворотных точек',
      'Получен ГПЗУ с пятном допустимой застройки и отступами',
      'Проверены ограничения культурного наследия и водоохранных зон',
      'Проверено отсутствие приаэродромных подзон с запретом ИЖС',
      'Отсутствуют аресты, сервитуты и наложения границ с соседями',
      'Согласована схема размещения дома (3 м / 5 м от красных линий)',
      'Подготовлен пакет для уведомления о планируемом строительстве',
      'Проверена совместимость участка с требованиями банка по эскроу',
      'Оценена возможность присвоения почтового адреса и регистрации',
    ],
  },
  {
    id: 'logistics',
    title: '04. Логистика и посадка',
    shortTitle: 'Логистика',
    items: [
      'Ширина подъездной дороги позволяет проезд шаланды и манипулятора',
      'Проверена высота арок, веток и воздушных линий на подъезде',
      'Есть площадка разгрузки 12×6 м без просадки в распутицу',
      'Определено место складирования сухого бруса под навесом',
      'Рассчитан радиус разворота автокрана и бетононасоса',
      'Посадка дома ориентирует гостиную и террасу на юг / юго-запад',
      'Учтена роза ветров и зимнее затенение от соседних строений',
      'Сохраняются ценные взрослые деревья вне пятна работ',
      'Выделено место под временный забор, бытовку и санузел бригады',
      'Согласован график заезда техники с администрацией посёлка',
    ],
  },
];

// Exact reference lines for 84 m² prefinished (total = 6 420 000 ₽)
const BASE_LEDGER_84: ReadonlyArray<{ index: string; label: string; amount: number; fixed?: boolean }> = [
  { index: '01', label: 'Аудит участка 40 п.', amount: 140000, fixed: true },
  { index: '02', label: 'Фундамент по геологии', amount: 890000 },
  { index: '03', label: 'Каркас 10–12%', amount: 1480000 },
  { index: '04', label: 'Контур 200–225 мм', amount: 760000 },
  { index: '05', label: 'Кровля и фасад', amount: 920000 },
  { index: '06', label: 'Панорамные окна', amount: 540000 },
  { index: '07', label: 'Стальные трубы', amount: 410000 },
  { index: '08', label: 'Отопление и пол', amount: 630000 },
  { index: '09', label: 'Предчистовая отделка', amount: 480000 },
  { index: '10', label: 'Паспорт дома + кадастр', amount: 170000, fixed: true },
];

export function computeLedgerLines(
  basePrice: number,
  turnkeyAdd: number,
  tier: TierId
): LedgerLine[] {
  const isTurnkey = tier === 'turnkey';
  const effectiveAdd = isTurnkey ? turnkeyAdd : 0;

  if (basePrice === 6420000 && !isTurnkey) {
    return BASE_LEDGER_84.map(({ index, label, amount }) => ({ index, label, amount }));
  }

  const fixedSum = 140000 + 170000;
  const baseVariableTarget = basePrice - fixedSum;
  const refVariableSum = 6420000 - fixedSum;
  const ratio = baseVariableTarget / refVariableSum;

  const lines: LedgerLine[] = BASE_LEDGER_84.map((item) => {
    if (item.fixed) {
      return { index: item.index, label: item.label, amount: item.amount };
    }
    const scaled = Math.round((item.amount * ratio) / 10000) * 10000;
    return {
      index: item.index,
      label: item.index === '09' && isTurnkey ? 'Чистовая отделка (капсула)' : item.label,
      amount: scaled,
    };
  });

  // Absorb rounding drift into line 03 (frame) so base sum matches basePrice exactly
  const currentSum = lines.reduce((acc, item) => acc + item.amount, 0);
  const diff = basePrice - currentSum;
  lines[2].amount += diff;

  if (isTurnkey && effectiveAdd > 0) {
    lines[8].amount += effectiveAdd;
  }

  return lines;
}

export function formatRubles(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

export function calculateMonthlyPayment(
  totalPrice: number,
  downPaymentPct: number,
  annualRatePct: number,
  termYears: number
): number {
  const loan = Math.round(totalPrice * (1 - downPaymentPct / 100));
  const r = annualRatePct / 100 / 12;
  const m = termYears * 12;
  if (r <= 0) {
    return Math.round(loan / m);
  }
  return Math.round((loan * (r * Math.pow(1 + r, m))) / (Math.pow(1 + r, m) - 1));
}
