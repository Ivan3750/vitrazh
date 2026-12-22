"use client";
import { itemPrice, basePrice } from "@/lib/catalog";
import { COLORS, glassLabel, fitHardware, HARDWARE } from "@/lib/pricing";
import WindowDiagram from "./WindowDiagram";
import Icon from "./Icon";

const nf = (n) => new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(n).replace(/ /g, " ");

export function cartItemFor(item, glass, color, hardware = "axor") {
  const hw = fitHardware(item.profile, hardware);
  const colorLabel = COLORS.find((c) => c.id === color)?.label;
  return {
    key: `${item.id}|${glass}|${color}|${hw}`,
    kind: "window",
    title: `Вікно ${item.profileName} ${item.width}×${item.height} мм`,
    details: [item.configLabel, glassLabel(item.profile, glass), `Колір: ${colorLabel}`, `Фурнітура: ${HARDWARE.find((h) => h.id === hw)?.label}`],
    unitPrice: itemPrice(item, glass, color, hw),
    meta: { cols: item.cols, width: item.width, height: item.height, color },
  };
}

// Мінімальна картка: креслення, назва, профіль і розмір, ціна. Параметри — у вікні «Детальніше».
export default function WindowCard({ item, onQuick }) {
  const price = basePrice(item);
  const open = () => onQuick?.(item, "g2", "white");
  return (
    <article className="group h-full flex flex-col bg-surface cursor-pointer" onClick={open}>
      <div className="bg-[#f0efea] aspect-[4/3] grid place-items-center p-10 transition-colors group-hover:bg-[#e9e8e2]">
        <WindowDiagram cols={item.cols} width={item.width} height={item.height} maxW={item.cols.length > 2 ? 240 : item.cols.length === 2 ? 190 : 130} maxH={170} />
      </div>
      <div className="p-6 flex-1 flex flex-col gap-1">
        <h3 className="text-lg font-semibold leading-snug text-ink">
          <button type="button" onClick={(e) => { e.stopPropagation(); open(); }} className="text-left">{item.configLabel} вікно</button>
        </h3>
        <p className="text-sm text-text-3">{item.profileName} · {item.width}×{item.height} мм</p>
        <div className="mt-auto pt-6 flex items-center justify-between gap-4">
          <p className="text-2xl font-semibold text-ink whitespace-nowrap"><span className="text-sm font-normal text-text-3 mr-1">від</span>{nf(price)} грн</p>
          <span className="text-sm font-semibold text-ink inline-flex items-center gap-1 group-hover:gap-2 transition-all">Обрати <Icon name="arrow" size={16} /></span>
        </div>
      </div>
    </article>
  );
}
