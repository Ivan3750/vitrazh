"use client";
import { useState } from "react";
import Link from "next/link";
import { getProfile, itemPrice, specOf, PROFILE_TAGS } from "@/lib/catalog";
import { COLORS, glassFor, glassLabel, fitHardware, HARDWARE } from "@/lib/pricing";
import { useCart } from "./CartProvider";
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

export default function WindowCard({ item, onQuick, initialGlass = "g2", initialColor = "white" }) {
  const choices = glassFor(item.profile).map((g) => g.id);
  const { add } = useCart();
  const [glass, setGlass] = useState(choices.includes(initialGlass) ? initialGlass : choices[0]);
  const [color, setColor] = useState(initialColor);
  const [added, setAdded] = useState(false);
  const profile = getProfile(item.profile);
  const tag = PROFILE_TAGS[item.profile];
  const price = itemPrice(item, glass, color);
  const specs = [
    specOf(profile, "Монтажна глибина"),
    specOf(profile, "Кількість камер") && `${specOf(profile, "Кількість камер").replace(/\s/g, "")} камер`,
    specOf(profile, "Коефіцієнт теплопередачі") && `Uf ${specOf(profile, "Коефіцієнт теплопередачі").replace(" Вт/м²K", "").replace(" Вт/Км²", "")}`,
  ].filter(Boolean);
  const colorName = COLORS.find((c) => c.id === color)?.label;
  const glasses = glassFor(item.profile);

  return (
    <article className="card flex flex-col h-full group">
      <button type="button" onClick={() => onQuick?.(item, glass, color)} className="relative bg-[#efeee9] h-52 grid place-items-center px-8 pt-8 pb-6 overflow-hidden" aria-label={`Деталі: ${item.configLabel} ${item.width}×${item.height}`}>
        {tag && <span className="badge absolute left-3 top-3 z-10">{tag.tag}</span>}
        <span className="absolute right-3 top-3 z-10 h-7 px-2.5 inline-flex items-center bg-white text-sm font-semibold text-ink whitespace-nowrap">{item.width} × {item.height}</span>
        <span className="absolute inset-x-0 bottom-0 z-10 py-2.5 bg-ink/85 text-bg text-sm font-semibold flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><Icon name="search" size={16} /> Переглянути деталі</span>
        <span className="w-full grid place-items-center transition-transform duration-500 group-hover:scale-[1.04]">
          <WindowDiagram cols={item.cols} width={item.width} height={item.height} color={color} maxW={item.cols.length > 2 ? 250 : 200} maxH={160} />
        </span>
      </button>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-sm text-text-3">{item.profileName}</p>
        <h3 className="mt-1 text-xl font-bold leading-tight text-ink">
          <button type="button" onClick={() => onQuick?.(item, glass, color)} className="text-left hover:underline underline-offset-4 decoration-1">{item.configLabel} вікно</button>
        </h3>
        <p className="mt-1.5 text-sm text-text-2">{specs.join(" · ")}</p>

        <div className="mt-4 pt-4 border-t border-line flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1.5" role="radiogroup" aria-label="Колір">
              {COLORS.map((c) => (
                <button key={c.id} type="button" role="radio" aria-checked={color === c.id} aria-label={c.label} title={c.label} onClick={() => setColor(c.id)}
                  className={`w-7 h-7 transition-transform shadow-[inset_0_0_0_1px_rgba(0,0,0,.2)] ${color === c.id ? "ring-2 ring-sel ring-offset-2 ring-offset-surface" : "hover:scale-110"}`} style={{ background: c.swatch }} />
              ))}
            </div>
            <span className="text-sm text-text-2">{colorName}</span>
          </div>
          <label className="sr-only" htmlFor={`gl-${item.id}`}>Склопакет</label>
          <select id={`gl-${item.id}`} className="field !h-10 !text-sm !pl-3" value={glass} onChange={(e) => setGlass(e.target.value)}>
            {glasses.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          </select>
        </div>

        <div className="mt-auto pt-5 flex items-baseline justify-between gap-3">
          <p className="num text-[2rem] leading-none whitespace-nowrap text-ink">{nf(price)}<span className="text-base text-text-2 ml-1">грн</span></p>
          <p className="text-xs text-text-3">без монтажу</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-outline !px-3" onClick={() => onQuick?.(item, glass, color)}>Детальніше</button>
          <button className={`btn ${added ? "btn-dark" : "btn-primary"} !px-3`} onClick={() => { add(cartItemFor(item, glass, color)); setAdded(true); setTimeout(() => setAdded(false), 1200); }} aria-label="Додати в кошик">
            {added ? <><Icon name="check" size={18} /> Додано</> : <><Icon name="bag" size={18} /> В кошик</>}
          </button>
        </div>
      </div>
    </article>
  );
}
