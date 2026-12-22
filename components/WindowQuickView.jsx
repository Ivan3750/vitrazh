"use client";
import { useState } from "react";
import Link from "next/link";
import { getProfile, itemPrice, specOf } from "@/lib/catalog";
import { COLORS, glassFor, hardwareFor, fitGlass, fitHardware, fmt } from "@/lib/pricing";
import { useCart } from "./CartProvider";
import { cartItemFor } from "./WindowCard";
import WindowDiagram from "./WindowDiagram";
import Icon from "./Icon";

// Крок вибору: підпис + варіанти. Один стиль вибраного варіанта для всіх кроків — чорне тло.
function Step({ label, value, children }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-text-3">{label}{value && <span className="text-ink font-medium"> · {value}</span>}</p>
      {children}
    </div>
  );
}
const opt = (on) => `h-11 px-4 text-sm font-medium text-left transition-colors ${on ? "bg-ink text-bg" : "bg-surface-2 text-ink hover:bg-soft"}`;

export default function WindowQuickView({ item, initialGlass = "g2", initialColor = "white", onDone }) {
  const { add } = useCart();
  const [glass, setGlass] = useState(fitGlass(item.profile, initialGlass));
  const [color, setColor] = useState(initialColor);
  const [hardware, setHardware] = useState(fitHardware(item.profile, "axor"));
  const [qty, setQty] = useState(1);
  const profile = getProfile(item.profile);
  const price = itemPrice(item, glass, color, hardware);
  const hw = hardwareFor(item.profile);
  const specs = [
    ["Профіль", specOf(profile, "Монтажна глибина")],
    ["Камер", specOf(profile, "Кількість камер")],
    ["Uf, Вт/м²K", specOf(profile, "Коефіцієнт теплопередачі")?.replace(" Вт/м²K", "").replace(" Вт/Км²", "")],
  ].filter((r) => r[1]);

  return (
    <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-6">
        <p className="text-text-2 -mt-3">{profile.name} · {item.width}×{item.height} мм</p>
        <div className="bg-[#f0efea] grid place-items-center px-6 py-8 md:px-8 md:py-12 text-text-2">
          <WindowDiagram cols={item.cols} width={item.width} height={item.height} color={color} dims maxW={item.cols.length > 2 ? 480 : item.cols.length === 2 ? 380 : 280} maxH={280} />
        </div>
        <dl className="grid grid-cols-3 gap-4">
          {specs.map(([k, v]) => (
            <div key={k}><dt className="text-xs text-text-3">{k}</dt><dd className="mt-1 font-medium text-ink">{v}</dd></div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col gap-7">
        <Step label="Склопакет">
          <div className="grid gap-2">
            {glassFor(item.profile).map((g) => (
              <button key={g.id} type="button" onClick={() => setGlass(g.id)} aria-pressed={glass === g.id} className={opt(glass === g.id)}>{g.label}</button>
            ))}
          </div>
        </Step>
        <Step label="Колір" value={COLORS.find((c) => c.id === color)?.label}>
          <div className="flex gap-3" role="radiogroup" aria-label="Колір">
            {COLORS.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={color === c.id} aria-label={c.label} title={c.label} onClick={() => setColor(c.id)}
                className={`w-10 h-10 shadow-[inset_0_0_0_1px_rgba(0,0,0,.18)] ${color === c.id ? "ring-2 ring-ink ring-offset-2 ring-offset-surface" : ""}`} style={{ background: c.swatch }} />
            ))}
          </div>
        </Step>
        <Step label="Фурнітура">
          <div className={`grid gap-2 ${hw.length > 1 ? "grid-cols-2" : ""}`}>
            {hw.map((h) => (
              <button key={h.id} type="button" onClick={() => setHardware(h.id)} aria-pressed={hardware === h.id} className={opt(hardware === h.id)}>{h.label}</button>
            ))}
          </div>
        </Step>

        <div className="mt-auto pt-6 border-t border-line flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-text-3">Вартість{qty > 1 ? ` за ${qty} шт.` : ""}</p>
              <p className="text-3xl font-semibold text-ink mt-1 whitespace-nowrap">{fmt(price * qty)}</p>
            </div>
            <div className="flex items-center bg-surface-2" aria-label="Кількість">
              <button type="button" className="w-10 h-10 grid place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше"><Icon name="minus" size={16} /></button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <button type="button" className="w-10 h-10 grid place-items-center" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Більше"><Icon name="plus" size={16} /></button>
            </div>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => { add(cartItemFor(item, glass, color, hardware), qty); onDone?.(); }}>Додати в кошик</button>
          <Link className="text-sm text-text-2 hover:text-ink underline underline-offset-4 self-center" href={`/calc/?profile=${item.profile}&config=${item.config}&w=${item.width}&h=${item.height}&glass=${glass}&color=${color}&hw=${hardware}`}>Потрібен інший розмір? Відкрити калькулятор</Link>
        </div>
      </div>
    </div>
  );
}
