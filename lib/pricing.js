// ============================================================================
// Ціни вікон — за прайсом клієнта (глухе за м² + одностулкове 600×900).
// Змінюйте лише цей файл, весь сайт перераховується автоматично.
// ============================================================================

// ---------------------------------------------------------------------------
// Прайс клієнта.
// GLAZED_M2 — «Глухе вікно без фурнітури», грн за 1 м² (білий / кольоровий).
// SASH_600x900 — «Одностулкове 600×900» з фурнітурою, грн за конструкцію.
// Колонки — склопакети конкретного профілю (у кожного свій набір і товщини).
// null — комбінація не існує (Aluplast Neo 76 з Axor).
// ---------------------------------------------------------------------------
export const PROFILE_GLASS = {
  "lider-58": [
    { id: "g1", label: "Однокамерний 24 мм" },
    { id: "g2", label: "Двокамерний 32 мм" },
  ],
  "76-ad": [
    { id: "g1", label: "Однокамерний 32 мм" },
    { id: "g2", label: "Двокамерний 32 мм" },
    { id: "g2e", label: "Енергозберігаючий 44 мм" },
    { id: "g2n", label: "Шумозахисний 44 мм" },
  ],
  "ideal-4000": [
    { id: "g1", label: "Однокамерний 32 мм" },
    { id: "g2", label: "Двокамерний 32 мм" },
    { id: "g2e", label: "Енергозберігаючий 40 мм" },
    { id: "g2n", label: "Шумозахисний 40 мм" },
  ],
  "neo-76-md": [
    { id: "g2", label: "Двокамерний 48 мм" },
    { id: "g2e", label: "Енергозберігаючий 48 мм" },
    { id: "g2n", label: "Шумозахисний 48 мм" },
  ],
  "neo-76-ad": [
    { id: "g2", label: "Двокамерний 48 мм" },
    { id: "g2e", label: "Енергозберігаючий 48 мм" },
    { id: "g2n", label: "Шумозахисний 48 мм" },
  ],
};

// [білий, кольоровий] за склопакетом
export const GLAZED_M2 = {
  "lider-58": { g1: [3454, 5055], g2: [3898, 5499] },
  "76-ad": { g1: [4288, 5438], g2: [4591, 5741], g2e: [4842, 6069], g2n: [6582, 7809] },
  "ideal-4000": { g1: [4340, 5782], g2: [4638, 6080], g2e: [4761, 6293], g2n: [6378, 7910] },
  "neo-76-md": { g2: [5267, 6752], g2e: [5467, 6952], g2n: [6730, 8215] },
  "neo-76-ad": { g2: [5080, 6790], g2e: [5280, 6990], g2n: [6543, 8253] },
};

// [білий, кольоровий] за фурнітурою і склопакетом
export const SASH_600x900 = {
  "lider-58": {
    axor: { g1: [5124, 6400], g2: [5333, 6609] },
    winkhaus: { g1: [5524, 6800], g2: [5733, 7009] },
  },
  "76-ad": {
    axor: { g1: [6289, 8105], g2: [6433, 8248], g2e: [6535, 8350], g2n: [7359, 9174] },
    winkhaus: { g1: [6689, 8505], g2: [6833, 8648], g2e: [6935, 8750], g2n: [7759, 9574] },
  },
  "ideal-4000": {
    axor: { g1: [6222, 8390], g2: [6362, 8528], g2e: [6488, 8654], g2n: [6972, 9138] },
    winkhaus: { g1: [6622, 8790], g2: [6762, 8928], g2e: [6888, 9054], g2n: [7372, 9538] },
  },
  "neo-76-md": {
    axor: null,
    winkhaus: { g2: [7208, 9360], g2e: [7305, 9455], g2n: [7814, 9964] },
  },
  "neo-76-ad": {
    axor: null,
    winkhaus: { g2: [7061, 9230], g2e: [7157, 9326], g2n: [7665, 9834] },
  },
};

// Профілі, що продаються з цінами (для сумісності з рештою сайту)
export const PROFILE_PRICE_M2 = Object.fromEntries(Object.entries(GLAZED_M2).map(([k, v]) => [k, v.g2?.[0] ?? 0]));

// Усі склопакети (для фільтрів/посилань); підписи конкретного профілю — glassFor()
export const GLASS = [
  { id: "g1", label: "Однокамерний" },
  { id: "g2", label: "Двокамерний" },
  { id: "g2e", label: "Енергозберігаючий" },
  { id: "g2n", label: "Шумозахисний" },
];
export const glassFor = (profile) => PROFILE_GLASS[profile] ?? GLASS;
export const glassLabel = (profile, glass) => glassFor(profile).find((g) => g.id === glass)?.label ?? glass;
/** Найближчий доступний склопакет для профілю */
export const fitGlass = (profile, glass) => (glassFor(profile).some((g) => g.id === glass) ? glass : glassFor(profile)[0].id);

export const COLORS = [
  { id: "white", label: "Білий", swatch: "#ffffff" },
  { id: "anthracite", label: "Антрацит", swatch: "#383e42" },
  { id: "brown", label: "Коричневий", swatch: "#5a3a26" },
  { id: "golden-oak", label: "Золотий дуб", swatch: "#b97a35" },
];

export const HARDWARE = [
  { id: "axor", label: "Axor (Україна)" },
  { id: "winkhaus", label: "Winkhaus (Німеччина)" },
];
/** Фурнітура, доступна для профілю (Neo 76 — лише Winkhaus) */
export const hardwareFor = (profile) => HARDWARE.filter((h) => SASH_600x900[profile]?.[h.id] !== null);
export const fitHardware = (profile, hw) => (hardwareFor(profile).some((h) => h.id === hw) ? hw : hardwareFor(profile)[0]?.id ?? "winkhaus");

export const SERVICES = [
  { id: "measure", label: "Виїзд замірника", perUnit: 0, note: "безкоштовно" },
  { id: "delivery", label: "Доставка по Києву", perUnit: 0, flat: 400 },
  { id: "install", label: "Монтаж", perUnit: 0, perM2: 650 },
  { id: "dismantle", label: "Демонтаж старого вікна", perUnit: 0, perM2: 250 },
  { id: "sill", label: "Підвіконня", perUnit: 0, perWidthM: 650 },
  { id: "drip", label: "Відлив", perUnit: 0, perWidthM: 350 },
  { id: "screen", label: "Москітна сітка", perUnit: 0, perM2: 450 },
];

export const MIN_AREA_M2 = 0.5;

export const fmt = (n) =>
  new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(Math.round(n)).replace(/ /g, " ") + " грн";

const SASH_AREA = 0.6 * 0.9;

/**
 * Модель ціни: глухе скління за м² × площа + доплата за кожну стулку, що відкривається.
 * Доплата за стулку = ціна «Одностулкового 600×900» − ціна глухого 0,54 м²,
 * тож для 600×900 результат точно збігається з прайсом.
 * @param {object} o
 * @param {string} o.profile  slug профілю
 * @param {number} o.width    мм
 * @param {number} o.height   мм
 * @param {number} o.sashes   кількість стулок, що відкриваються
 * @param {string} o.glass    id склопакета
 * @param {string} o.color    id кольору
 * @param {string} o.hardware id фурнітури
 * @param {string[]} o.services id послуг
 */
export function calcPrice({ profile, width, height, sashes = 0, glass = "g2", color = "white", hardware = "axor", services = [] }) {
  const w = Math.max(0, width) / 1000;
  const h = Math.max(0, height) / 1000;
  const area = Math.max(MIN_AREA_M2, w * h);
  const g = fitGlass(profile, glass);
  const hw = fitHardware(profile, hardware);
  const ci = color === "white" ? 0 : 1;
  const m2 = GLAZED_M2[profile]?.[g]?.[ci] ?? 0;
  const sashPrice = SASH_600x900[profile]?.[hw]?.[g]?.[ci];
  const sashAdd = sashPrice != null ? sashPrice - m2 * SASH_AREA : 0;
  const construction = m2 * area + sashAdd * sashes;

  let extra = 0;
  const lines = [];
  for (const id of services) {
    const s = SERVICES.find((x) => x.id === id);
    if (!s) continue;
    const v = (s.flat ?? 0) + (s.perM2 ?? 0) * area + (s.perWidthM ?? 0) * w;
    extra += v;
    lines.push({ id, label: s.label, value: v });
  }
  return { area, construction, extra, total: construction + extra, lines };
}
