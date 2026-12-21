import { useId } from "react";

// Кольори підвіконня: верх / торець / текстура
const SILL = {
  white: { top: "#f6f5f1", front: "#e2e0d9", edge: "#c9c7bf", vein: null },
  "golden-oak": { top: "#b8783a", front: "#9a5f27", edge: "#6e3f14", vein: "#7a4513" },
  anthracite: { top: "#454b50", front: "#33383c", edge: "#1c1f22", vein: null },
  marble: { top: "#ebe9e4", front: "#d9d6cf", edge: "#bdb9b0", vein: "#9c988f" },
};

/**
 * Ілюстрація підвіконня в інтер'єрі (без градієнтів): стіна, відкіс, вікно з видом, підвіконня.
 * depth — глибина підвіконня, мм (впливає на видиму ширину поверхні); color — id кольору.
 */
export default function ProductArt({ className = "", depth = 250, color = "white" }) {
  const uid = useId().replace(/:/g, "");
  const s = SILL[color] ?? SILL.white;
  const d = 12 + Math.min(1, Math.max(0, (depth - 100) / 500)) * 46; // видима глибина, px
  const sy = 176; // лінія підвіконня
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={`Підвіконня ${depth} мм`} preserveAspectRatio="xMidYMid slice">
      <defs>
        {s.vein && (
          <pattern id={`v${uid}`} width="60" height="14" patternUnits="userSpaceOnUse">
            <rect width="60" height="14" fill={s.top} />
            <path d="M0 4 Q15 1 30 5 T60 4" stroke={s.vein} strokeOpacity={color === "marble" ? ".35" : ".3"} strokeWidth=".6" fill="none" />
            <path d="M0 10 Q20 13 40 9 T60 11" stroke={s.vein} strokeOpacity=".2" strokeWidth=".5" fill="none" />
          </pattern>
        )}
      </defs>
      {/* стіна */}
      <rect width="400" height="300" fill="#e6e3dc" />
      <rect y="262" width="400" height="38" fill="#d9d5cc" />
      {/* відкоси */}
      <polygon points="92,26 308,26 292,40 108,40" fill="#f1efea" />
      <polygon points={`92,26 108,40 108,${sy - d} 92,${sy - d}`} fill="#ebe8e2" />
      <polygon points={`308,26 292,40 292,${sy - d} 308,${sy - d}`} fill="#dedad2" />
      {/* вікно */}
      <rect x="108" y="40" width="184" height={sy - d - 40} fill="#f2f1eb" />
      <rect x="108" y="40" width="184" height={sy - d - 40} fill="none" stroke="#b4b3ab" strokeWidth="1" />
      {[[116, 48, 80], [204, 48, 80]].map(([x, y, w], i) => {
        const h = sy - d - 56;
        return (
          <g key={i}>
            <rect x={x - 1} y={y - 1} width={w + 2} height={h + 2} fill="#2b2d2f" />
            <rect x={x} y={y} width={w} height={h} fill="#cfe4ee" />
            {/* вид за вікном: дерева та дахи */}
            <path d={`M${x} ${y + h * 0.7} q10 -14 20 -6 q8 -12 18 -2 q10 -10 20 0 q12 -8 22 4 L${x + w} ${y + h} L${x} ${y + h}Z`} fill="#9db6a2" />
            <rect x={x} y={y + h * 0.86} width={w} height={h * 0.14} fill="#c8c2b6" />
            <polygon points={`${x},${y + h * 0.2} ${x + w * 0.6},${y} ${x + w * 0.85},${y} ${x},${y + h * 0.52}`} fill="#fff" opacity=".35" />
          </g>
        );
      })}
      <rect x="198" y="40" width="4" height={sy - d - 40} fill="#e4e3dc" />
      <rect x="187" y={(sy - d + 40) / 2 - 6} width="4" height="12" fill="#fbfbf8" stroke="#999" strokeWidth=".5" />
      {/* підвіконня: поверхня (перспектива) + торець */}
      <polygon points={`92,${sy - d} 308,${sy - d} 336,${sy} 64,${sy}`} fill={s.vein ? `url(#v${uid})` : s.top} />
      <polygon points={`92,${sy - d} 308,${sy - d} 336,${sy} 64,${sy}`} fill="none" stroke={s.edge} strokeOpacity=".5" strokeWidth=".6" />
      <rect x="64" y={sy} width="272" height="9" fill={s.front} />
      <rect x="64" y={sy + 9} width="272" height="1.5" fill={s.edge} />
      {/* тінь під підвіконням */}
      <rect x="70" y={sy + 10.5} width="260" height="7" fill="#000" opacity=".08" />
      {/* радіатор */}
      <g fill="#f4f3ef" stroke="#cfccc4" strokeWidth=".8">
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={124 + i * 15.5} y={sy + 34} width="13" height="54" />)}
      </g>
      <rect x="124" y={sy + 34} width="153" height="4" fill="#000" opacity=".05" />
    </svg>
  );
}
