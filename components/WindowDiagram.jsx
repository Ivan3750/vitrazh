import { useId } from "react";

// Реалістичні кольори профілю (без градієнтів: об'єм — пласкими світлими/темними гранями)
// white — RAL 9016, anthracite — RAL 7016, brown — «темний горіх», golden-oak — «золотий дуб» (ламінація з текстурою)
const FRAMES = {
  white: { face: "#f2f1eb", light: "#ffffff", shade: "#d8d7cf", edge: "#a3a29a", handle: "#fbfbf8", grain: null },
  anthracite: { face: "#3d4348", light: "#4d545a", shade: "#2d3236", edge: "#17191b", handle: "#3d4348", grain: null },
  brown: { face: "#4e3323", light: "#61412d", shade: "#3b261a", edge: "#1e120b", handle: "#4e3323", grain: "#2a190f" },
  "golden-oak": { face: "#b3742f", light: "#c78a43", shade: "#965b20", edge: "#5a3310", handle: "#8a5420", grain: "#7a4513" },
};

/**
 * Креслення-візуалізація вікна. Пропорції відповідають розмірам, колір рами — вибраному кольору.
 * cols: "F" — глуха частина, "T" — поворотно-відкидна стулка (ліва половина — петлі ліворуч, права — праворуч).
 * dims — показати розміри.
 */
export default function WindowDiagram({ cols = ["T"], width = 1000, height = 1300, color = "white", dims = false, className = "", maxW = 220, maxH = 220 }) {
  const uid = useId().replace(/:/g, "");
  const f = FRAMES[color] ?? FRAMES.white;
  const ratio = width / height;
  let vw = 100;
  let vh = 100 / ratio;
  if (vh > 100) { vh = 100; vw = 100 * ratio; }
  const pad = 3;
  const padR = dims ? 24 : 3; // праворуч — підпис висоти
  const padB = dims ? 13 : 3; // знизу — підпис ширини
  const frame = Math.max(4, Math.min(vw, vh) * 0.07);
  const n = cols.length;
  const innerW = vw - frame * 2;
  const innerH = vh - frame * 2;
  const colW = innerW / n;
  const mull = 2.6; // імпост
  const sash = Math.max(2.6, frame * 0.62);
  const bevel = Math.max(0.9, frame * 0.22);
  const grainFill = f.grain ? `url(#g${uid})` : f.face;

  // Рамка з об'ємом: верх/ліво світліші, низ/право темніші
  const Bevel = ({ x, y, w, h, t }) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill={grainFill} />
      <polygon points={`${x},${y} ${x + w},${y} ${x + w - t},${y + t} ${x + t},${y + t} ${x + t},${y + h - t} ${x},${y + h}`} fill={f.light} opacity=".7" />
      <polygon points={`${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${x + t},${y + h - t} ${x + w - t},${y + h - t} ${x + w - t},${y + t}`} fill={f.shade} opacity=".75" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={f.edge} strokeWidth=".4" />
    </>
  );

  const Glass = ({ x, y, w, h }) => (
    <g>
      <rect x={x - 0.5} y={y - 0.5} width={w + 1} height={h + 1} fill="#2b2d2f" />
      <rect x={x} y={y} width={w} height={h} fill="#cfe4ee" />
      <rect x={x} y={y + h * 0.62} width={w} height={h * 0.38} fill="#b8d4e1" opacity=".55" />
      <polygon points={`${x},${y + h * 0.18} ${x + w * 0.62},${y} ${x + w * 0.86},${y} ${x},${y + h * 0.5}`} fill="#fff" opacity=".42" />
      <polygon points={`${x},${y + h * 0.58} ${x + w},${y + h * 0.16} ${x + w},${y + h * 0.24} ${x},${y + h * 0.66}`} fill="#fff" opacity=".22" />
    </g>
  );

  return (
    <svg viewBox={`${-pad} ${-pad} ${vw + pad + padR} ${vh + pad + padB}`} className={className} style={{ maxWidth: maxW, maxHeight: maxH, width: "100%", height: "auto" }} role="img" aria-label={`Вікно ${width}×${height} мм`}>
      {f.grain && (
        <defs>
          <pattern id={`g${uid}`} width="14" height="3.2" patternUnits="userSpaceOnUse">
            <rect width="14" height="3.2" fill={f.face} />
            <path d="M0 .9 Q3.5 .4 7 .9 T14 .9" stroke={f.grain} strokeOpacity=".28" strokeWidth=".35" fill="none" />
            <path d="M0 2.3 Q4 2.8 8 2.2 T14 2.4" stroke={f.grain} strokeOpacity=".18" strokeWidth=".3" fill="none" />
          </pattern>
        </defs>
      )}
      {/* тінь на стіні */}
      <rect x="1.2" y="1.6" width={vw} height={vh} fill="#000" opacity=".1" />
      {/* зовнішня рама */}
      <Bevel x={0} y={0} w={vw} h={vh} t={bevel} />
      <rect x={frame - 0.6} y={frame - 0.6} width={innerW + 1.2} height={innerH + 1.2} fill={f.shade} />
      {cols.map((c, i) => {
        const x = frame + i * colW + (i > 0 ? mull / 2 : 0);
        const w = colW - (i > 0 ? mull / 2 : 0) - (i < n - 1 ? mull / 2 : 0);
        const y = frame;
        const h = innerH;
        const left = i < n / 2;
        const open = c === "T";
        const bead = 1.5; // штапик глухої частини
        const gx = x + (open ? sash : bead);
        const gy = y + (open ? sash : bead);
        const gw = w - (open ? sash * 2 : bead * 2);
        const gh = h - (open ? sash * 2 : bead * 2);
        const hx = left ? x + w - sash * 0.5 : x + sash * 0.5;
        const hy = y + h / 2;
        return (
          <g key={i}>
            {open ? <Bevel x={x} y={y} w={w} h={h} t={bevel * 0.8} /> : <rect x={x} y={y} width={w} height={h} fill={grainFill} stroke={f.edge} strokeWidth=".3" />}
            <Glass x={gx} y={gy} w={gw} h={gh} />
            {open && (
              <>
                <polyline points={left ? `${gx + gw},${gy + gh / 2} ${gx},${gy} ${gx},${gy + gh} ${gx + gw},${gy + gh / 2}` : `${gx},${gy + gh / 2} ${gx + gw},${gy} ${gx + gw},${gy + gh} ${gx},${gy + gh / 2}`} fill="none" stroke="#1a1a1a" strokeOpacity=".6" strokeWidth=".45" strokeDasharray="2 1.6" />
                <polyline points={`${gx},${gy + gh} ${gx + gw / 2},${gy} ${gx + gw},${gy + gh}`} fill="none" stroke="#1a1a1a" strokeOpacity=".35" strokeWidth=".4" strokeDasharray="2 1.6" />
                {/* ручка: розетка + важіль */}
                <rect x={hx - 0.95} y={hy - 2.4} width="1.9" height="4.8" fill={f.handle} stroke="#000" strokeOpacity=".35" strokeWidth=".25" />
                <rect x={hx - 0.55} y={hy - 0.6} width="1.1" height="6.2" fill={f.handle} stroke="#000" strokeOpacity=".35" strokeWidth=".25" />
              </>
            )}
          </g>
        );
      })}
      {dims && (
        <g fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeOpacity=".35" strokeWidth=".3" fontSize="3.6" fontFamily="system-ui">
          <line x1="0" y1={vh + 5} x2={vw} y2={vh + 5} />
          <line x1="0" y1={vh + 3.6} x2="0" y2={vh + 6.4} /><line x1={vw} y1={vh + 3.6} x2={vw} y2={vh + 6.4} />
          <text x={vw / 2} y={vh + 10.5} textAnchor="middle" stroke="none">{width} мм</text>
          <line x1={vw + 5} y1="0" x2={vw + 5} y2={vh} />
          <line x1={vw + 3.6} y1="0" x2={vw + 6.4} y2="0" /><line x1={vw + 3.6} y1={vh} x2={vw + 6.4} y2={vh} />
          <text x={vw + 7.5} y={vh / 2 + 1.2} textAnchor="start" stroke="none">{height} мм</text>
        </g>
      )}
    </svg>
  );
}
