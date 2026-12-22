"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

export default function Modal({ open, onClose, title, children, wide = false }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open || !mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-(--z-modal) grid place-items-center p-3 md:p-6 bg-deep/50 backdrop-blur-sm anim-fade" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`anim-pop w-full ${wide ? "max-w-6xl" : "max-w-md"} bg-surface p-6 md:p-10 relative max-h-[92vh] overflow-y-auto`}>
        <button onClick={onClose} className="absolute right-4 top-4 w-11 h-11 grid place-items-center text-text-2 hover:text-ink hover:bg-surface-2 transition-colors" aria-label="Закрити"><Icon name="x" size={24} /></button>
        <h3 className="text-2xl md:text-3xl font-semibold leading-tight text-ink pr-12">{title}</h3>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  , document.body);
}
