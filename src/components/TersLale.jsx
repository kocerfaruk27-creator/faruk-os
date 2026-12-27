import React, { useId } from "react";

// Ters lale (Fritillaria imperialis). Bütün çizgiler pathLength=1000 ile gelir,
// böylece giriş animasyonu her birini kalemle çiziliyormuş gibi açabilir.

const f = (n) => n.toFixed(1);

const leaf = (x, y, deg, len, width, bend) => {
  const a = (deg * Math.PI) / 180;
  const tx = x + Math.cos(a) * len;
  const ty = y + Math.sin(a) * len;
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  const mx = x + Math.cos(a) * len * 0.45 + nx * bend;
  const my = y + Math.sin(a) * len * 0.45 + ny * bend;
  return {
    outline: `M${f(x)} ${f(y)}Q${f(mx + nx * width)} ${f(my + ny * width)} ${f(tx)} ${f(ty)}Q${f(
      mx - nx * width
    )} ${f(my - ny * width)} ${f(x)} ${f(y)}`,
    rib: `M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(tx)} ${f(ty)}`,
  };
};

const STEM = "M204 660C196 560 210 470 203 380C199 310 199 250 200 172";

const STEM_LEAVES = [
  leaf(201, 600, -158, 132, 15, -26),
  leaf(202, 582, -24, 138, 15, 28),
  leaf(204, 540, -148, 126, 14, -24),
  leaf(205, 520, -34, 122, 14, 24),
  leaf(206, 478, -142, 112, 13, -20),
  leaf(206, 460, -40, 108, 13, 20),
  leaf(204, 420, -134, 92, 11, -16),
  leaf(203, 404, -48, 90, 11, 16),
  leaf(201, 368, -124, 70, 9, -11),
  leaf(201, 356, -57, 68, 9, 11),
];

const CROWN_LEAVES = [
  leaf(198, 172, -168, 84, 9, 20),
  leaf(202, 172, -12, 84, 9, -20),
  leaf(198, 170, -146, 104, 10, 17),
  leaf(202, 170, -34, 104, 10, -17),
  leaf(199, 168, -122, 118, 11, 12),
  leaf(201, 168, -58, 118, 11, -12),
  leaf(200, 168, -101, 130, 11, 6),
  leaf(200, 168, -78, 126, 11, -6),
];

const BELLS = [
  { x: 154, y: 208, rot: 7, s: 0.86, back: true, stalk: "M199 174C184 170 160 180 154 208" },
  { x: 246, y: 208, rot: -7, s: 0.86, back: true, stalk: "M201 174C216 170 240 180 246 208" },
  { x: 108, y: 212, rot: 15, s: 0.98, stalk: "M199 174C170 158 118 170 108 212" },
  { x: 292, y: 212, rot: -15, s: 0.98, stalk: "M201 174C230 158 282 170 292 212" },
  { x: 200, y: 216, rot: 0, s: 1.08, stalk: "M200 172C201 186 200 200 200 216" },
];

const PETAL_LEFT = "M0 0C-25 3-39 32-36 62C-36 73-33 80-28 84C-21 79-16 73-15 64C-17 40-12 16 0 0";
const PETAL_RIGHT = "M0 0C25 3 39 32 36 62C36 73 33 80 28 84C21 79 16 73 15 64C17 40 12 16 0 0";
const PETAL_FRONT = "M0 0C-15 8-22 36-18 66C-15 78-7 86 0 91C7 86 15 78 18 66C22 36 15 8 0 0";
const VEINS = ["M0 6C-1 34-1 60 0 84", "M-5 14C-10 36-11 56-9 74", "M5 14C10 36 11 56 9 74"];
const STAMENS = ["M-7 80L-9 101", "M0 86L0 109", "M7 80L9 101"];

const Bell = ({ bell, ids }) => (
  <g transform={`translate(${bell.x} ${bell.y}) rotate(${bell.rot}) scale(${bell.s})`}>
    <g className="tl-bell">
      <g className="tl-fill">
        {STAMENS.map((d) => (
          <path key={d} d={d} stroke="#e9d9a6" strokeWidth="1.6" />
        ))}
        <path d={PETAL_LEFT} fill={`url(#${ids.side})`} />
        <path d={PETAL_RIGHT} fill={`url(#${ids.side})`} />
        <path d={PETAL_FRONT} fill={`url(#${ids.front})`} />
        {bell.back && <path d={`${PETAL_LEFT}${PETAL_RIGHT}${PETAL_FRONT}`} fill="#2a0905" opacity=".42" />}
      </g>
      <g className="tl-lines tl-bell-lines" stroke="#f6cfa4">
        <path className="tl-line" pathLength="1000" d={PETAL_LEFT} />
        <path className="tl-line" pathLength="1000" d={PETAL_RIGHT} />
        <path className="tl-line" pathLength="1000" d={PETAL_FRONT} />
        {VEINS.map((d) => (
          <path key={d} className="tl-line" pathLength="1000" d={d} strokeWidth=".7" opacity=".6" />
        ))}
      </g>
    </g>
  </g>
);

const TersLale = ({ className = "", style }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids = { front: `f${uid}`, side: `s${uid}`, leaf: `l${uid}` };
  const green = [...STEM_LEAVES, ...CROWN_LEAVES];

  return (
    <svg
      viewBox="40 24 320 640"
      className={className}
      style={style}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={ids.front} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f2413" />
          <stop offset=".45" stopColor="#d64a1f" />
          <stop offset="1" stopColor="#f0893a" />
        </linearGradient>
        <linearGradient id={ids.side} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#64170d" />
          <stop offset="1" stopColor="#bb3d19" />
        </linearGradient>
        <linearGradient id={ids.leaf} gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="660">
          <stop offset="0" stopColor="#6d8a48" />
          <stop offset="1" stopColor="#1f3a24" />
        </linearGradient>
      </defs>

      <g className="tl-fill">
        <path d={STEM} stroke="#3f5a33" strokeWidth="6" />
        {green.map((l) => (
          <path key={l.outline} d={l.outline} fill={`url(#${ids.leaf})`} />
        ))}
        {BELLS.map((b) => (
          <path key={b.stalk} d={b.stalk} stroke="#5b6f3a" strokeWidth="3" />
        ))}
      </g>

      <g className="tl-lines" stroke="#dfe3c0" strokeWidth="1.3">
        <path className="tl-line tl-stem" pathLength="1000" d={STEM} strokeWidth="2" />
        <g className="tl-stem-leaves">
          {STEM_LEAVES.map((l) => (
            <g key={l.outline}>
              <path className="tl-line" pathLength="1000" d={l.outline} />
              <path className="tl-line" pathLength="1000" d={l.rib} strokeWidth=".7" opacity=".55" />
            </g>
          ))}
        </g>
        <g className="tl-crown">
          {CROWN_LEAVES.map((l) => (
            <g key={l.outline}>
              <path className="tl-line" pathLength="1000" d={l.outline} />
              <path className="tl-line" pathLength="1000" d={l.rib} strokeWidth=".7" opacity=".55" />
            </g>
          ))}
        </g>
        <g className="tl-stalks">
          {BELLS.map((b) => (
            <path key={b.stalk} className="tl-line" pathLength="1000" d={b.stalk} />
          ))}
        </g>
      </g>

      <g strokeWidth="1.3">
        {BELLS.map((b) => (
          <Bell key={b.x} bell={b} ids={ids} />
        ))}
      </g>

      <circle className="tl-pen" r="3" fill="#fff3d6" opacity="0" />
    </svg>
  );
};

export default TersLale;
