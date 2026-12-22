"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { unitCalc } from "@/lib/shop";
import { fmt } from "@/lib/pricing";
import { useCart } from "./CartProvider";
import ProductArt from "./ProductArt";
import Icon from "./Icon";

const clamp = (v, a, b) => Math.min(b, Math.max(a, Math.round(+v || a)));

export default function ProductConfigurator({ product, onAdded }) {
  const pr = product.pricing;
  const { add } = useCart();
  const [w, setW] = useState(pr.defaultW ?? 0);
  const [h, setH] = useState(pr.defaultH ?? 0);
  const [length, setLength] = useState(pr.defaultLength ?? 0);
  const [choices, setChoices] = useState(() => Object.fromEntries((product.options ?? []).map((o) => [o.id, o.choices[0].id])));
  const [extras, setExtras] = useState([]);
  const [qty, setQty] = useState(1);

  const calc = useMemo(() => unitCalc(product, { w: +w, h: +h, length: +length, choices, extras }), [product, w, h, length, choices, extras]);

  const label = (o) => o.choices.find((c) => c.id === choices[o.id])?.label;
  const details = [
    ...(pr.type === "area" ? [`Розмір: ${w}×${h} мм`] : pr.type === "length" ? [`Довжина: ${length} мм`] : []),
    ...(product.options ?? []).map((o) => `${o.label}: ${label(o)}`),
    ...(product.extras ?? []).filter((e) => extras.includes(e.id)).map((e) => e.label),
  ];
  const key = [product.id, w, h, length, JSON.stringify(choices), extras.join(",")].join("|");

  function addToCart() {
    add({ key, kind: product.category, title: product.title, details, image: product.image, unitPrice: Math.round(calc.unit), meta: { product: product.id } }, qty);
    onAdded?.();
  }

  const num = (label, val, set, min, max) => (
    <label className="block text-sm">
      <span className="text-text-2">{label} <span className="text-xs">({min}–{max} мм)</span></span>
      <input type="number" inputMode="numeric" className="field mt-1" min={min} max={max} value={val} onChange={(e) => set(e.target.value === "" ? "" : +e.target.value)} onBlur={(e) => set(clamp(e.target.value, min, max))} />
    </label>
  );

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,380px)_1fr]">
      <div className="hidden md:block">
        <div className="relative aspect-square bg-[#f0efea]">
          {product.image ? <Image src={product.image} alt={product.title} fill sizes="380px" className="object-cover" /> : <ProductArt depth={product.depth} color={choices.color} className="w-full h-full" />}
        </div>
        <p className="text-sm text-text-2 mt-4 leading-relaxed">{product.description}</p>
      </div>
      <div className="flex flex-col gap-7">
        {pr.type === "area" && (
          <div className="grid grid-cols-2 gap-3">
            {num("Ширина", w, setW, pr.minW, pr.maxW)}
            {num("Висота", h, setH, pr.minH, pr.maxH)}
          </div>
        )}
        {pr.type === "length" && <div>{num("Довжина", length, setLength, pr.minLength, pr.maxLength)}</div>}

        {(product.options ?? []).map((o) => (
          <fieldset key={o.id}>
            <legend className="text-sm text-text-3 mb-3">{o.label} · <span className="text-ink font-medium">{label(o)}</span></legend>
            <div className="flex flex-wrap gap-2">
              {o.choices.map((c) => {
                const active = choices[o.id] === c.id;
                const visual = c.swatch || c.image;
                return (
                  <button key={c.id} type="button" onClick={() => setChoices((s) => ({ ...s, [o.id]: c.id }))} aria-pressed={active} title={c.label}
                    className={`transition-all ${visual ? (active ? "p-1 ring-2 ring-ink" : "p-1 hover:ring-1 hover:ring-ink/30") : `h-11 px-4 text-sm font-medium ${active ? "bg-ink text-bg" : "bg-surface-2 text-ink hover:bg-soft"}`}`}>
                    {c.swatch && <span className="block w-8 h-8 shadow-[inset_0_0_0_1px_rgba(0,0,0,.18)]" style={{ background: c.swatch }} />}
                    {c.image && <Image src={c.image} alt={c.label} width={36} height={36} className="block w-9 h-9 object-cover" />}
                    {!visual && c.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        {(product.extras ?? []).map((e) => (
          <label key={e.id} className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="checkbox" className="accent-[#0a0a0a] w-4 h-4" checked={extras.includes(e.id)} onChange={() => setExtras((a) => (a.includes(e.id) ? a.filter((x) => x !== e.id) : [...a, e.id]))} />
            {e.label} <span className="text-text-2">+{fmt(e.price)}</span>
          </label>
        ))}

        <div className="flex flex-col gap-4 border-t border-line pt-6">
          <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-text-3">Вартість{qty > 1 ? ` за ${qty} шт.` : ""}</p>
            <p className="text-3xl font-semibold text-ink mt-1 whitespace-nowrap">{fmt(calc.unit * qty)}</p>
          </div>
            <div className="flex items-center bg-surface-2" aria-label="Кількість">
              <button type="button" className="w-10 h-11 grid place-items-center hover:bg-soft" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше"><Icon name="minus" size={16} /></button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <button type="button" className="w-10 h-11 grid place-items-center hover:bg-soft" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Більше"><Icon name="plus" size={16} /></button>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-block" onClick={addToCart}>Додати в кошик</button>
        </div>
      </div>
    </div>
  );
}
