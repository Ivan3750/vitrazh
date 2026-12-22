"use client";
import { useState } from "react";
import Image from "next/image";
import { minPrice } from "@/lib/shop";
import Modal from "./Modal";
import ProductConfigurator from "./ProductConfigurator";
import ProductArt from "./ProductArt";
import Reveal from "./Reveal";
import Icon from "./Icon";

const nf = (n) => new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(n).replace(/ /g, " ");

export default function ShopGrid({ products }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 3) * 80}>
            <article className="group h-full flex flex-col bg-surface cursor-pointer" onClick={() => setActive(p)}>
              <div className="zoom-img relative aspect-[4/3] bg-[#f0efea] overflow-hidden">
                {p.image ? <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 440px, (min-width:640px) 50vw, 100vw" className="object-cover" /> : <ProductArt depth={p.depth} className="absolute inset-0 w-full h-full" />}
              </div>
              <div className="p-6 flex-1 flex flex-col gap-1">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  <button type="button" onClick={(e) => { e.stopPropagation(); setActive(p); }} className="text-left">{p.title}</button>
                </h3>
                <p className="text-sm text-text-3">{p.short}</p>
                <div className="mt-auto pt-6 flex items-center justify-between gap-4">
                  <p className="text-2xl font-semibold text-ink whitespace-nowrap"><span className="text-sm font-normal text-text-3 mr-1">від</span>{nf(minPrice(p))} грн</p>
                  <span className="text-sm font-semibold text-ink inline-flex items-center gap-1 group-hover:gap-2 transition-all">Обрати <Icon name="arrow" size={16} /></span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title ?? ""} wide>
        {active && <ProductConfigurator key={active.id} product={active} onAdded={() => setActive(null)} />}
      </Modal>
      <p className="mt-12 small !text-text-3">Ціни орієнтовні. Остаточну вартість підтвердить менеджер після оформлення замовлення.</p>
    </>
  );
}
