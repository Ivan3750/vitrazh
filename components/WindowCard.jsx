"use client";
import { useState } from "react";
import Link from "next/link";
import { getProfile, itemPrice, specOf, PROFILE_TAGS, GLASS_SHORT } from "@/lib/catalog";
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
  const stats = [
    ["Профіль", specOf(profile, "Монтажна глибина")],
    ["Камер", specOf(profile, "Кількість камер")?.replace(/\s/g, "")],
    ["Uf", specOf(profile, "Коефіцієнт теплопередачі")?.replace(" Вт/м²K", "").replace(" Вт/Км²", "")],
  ].filter((r) => r[1]);
  const colorName = COLORS.find((c) => c.id === color)?.label;

  return (
    <article className="card flex flex-col h-full group overflow-hidden">
      <div className="relative bg-[#ebeae4] h-72 grid place-items-center px-8 pt-12 pb-8">
        <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-2">
          {tag ? <span className="badge">{tag.tag}</span> : <span />}
          <span className="chip !h-8 !bg-white/80 num !font-medium whitespace-nowrap shrink-0">{item.width} × {item.height} мм</span>
        </div>
        <button type="button" onClick={() => onQuick?.(item, glass, color)} className="relative z-0 w-full grid place-items-center transition-transform duration-500 group-hover:scale-[1.04]" aria-label={`Детальніше: ${item.configLabel} ${item.width}×${item.height}`}>
          <WindowDiagram cols={item.cols} width={item.width} height={item.height} color={color} maxW={item.cols.length > 2 ? 280 : 230} maxH={200} />
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Link href={`/catalog/${item.profile}/`} className="text-sm font-semibold text-accent-fg hover:underline self-start">{item.profileName}</Link>
          <h3 className="h3">{item.configLabel} вікно</h3>
          <p className="text-sm text-text-2">{item.configHint}</p>
        </div>

        <dl className="grid grid-cols-3 border-y border-line divide-x divide-line">
          {stats.map(([k, v]) => (
            <div key={k} className="py-3 px-2 first:pl-0 flex flex-col gap-1">
              <dd className="num text-xl leading-none">{v}</dd>
              <dt className="text-xs text-text-3">{k}</dt>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-2">
          <p className="text-sm text-text-2">Колір: <b className="text-ink font-semibold">{colorName}</b></p>
          <div className="flex gap-2" role="radiogroup" aria-label="Колір">
            {COLORS.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={color === c.id} aria-label={c.label} title={c.label} onClick={() => setColor(c.id)}
                className={`w-9 h-9 transition-all shadow-[inset_0_0_0_1px_rgba(0,0,0,.2)] ${color === c.id ? "ring-2 ring-sel ring-offset-2 ring-offset-surface" : "hover:scale-110"}`} style={{ background: c.swatch }} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm text-text-2">Склопакет: <b className="text-ink font-semibold">{glassLabel(item.profile, glass)}</b></p>
          <div className={`grid gap-1 bg-surface-2 p-1 ${choices.length === 3 ? "grid-cols-3" : "grid-cols-2"}`} role="radiogroup" aria-label="Склопакет">
            {choices.map((g) => (
              <button key={g} type="button" role="radio" aria-checked={glass === g} onClick={() => setGlass(g)}
                className={`h-10 px-1 text-xs font-semibold transition-colors ${glass === g ? "bg-ink text-bg" : "text-text-2 hover:text-ink hover:bg-surface"}`}>{GLASS_SHORT[g]}</button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-4 pt-1">
          <div className="flex flex-col gap-1.5">
            <p className="num text-[2.5rem] leading-none whitespace-nowrap">{nf(price)}<span className="text-lg text-text-2 ml-1.5">грн</span></p>
            <span className="text-xs text-text-3">за конструкцію, без монтажу</span>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <button className={`btn ${added ? "btn-dark" : "btn-primary"} !px-3`} onClick={() => { add(cartItemFor(item, glass, color)); setAdded(true); setTimeout(() => setAdded(false), 1200); }}>
              {added ? <><Icon name="check" size={18} /> Додано</> : <><Icon name="bag" size={18} /> В кошик</>}
            </button>
            <button className="btn btn-outline !px-4" onClick={() => onQuick?.(item, glass, color)}>Деталі</button>
          </div>
        </div>
      </div>
    </article>
  );
}
