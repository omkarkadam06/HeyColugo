import { useMemo, useState, useEffect, useRef } from "react";

const TYPES = {
  mango: {
    label: "Mango", emoji: "🥭", petals: 0,
    pal: ["#6f9f34", "#82b043", "#5a8a2a", "#9bc255"],
    leaf: { d: "M0 0 C10 -5 28 -6 40 0 C28 6 10 5 0 0Z", size: 1.9 },
  },
  apple: {
    label: "Apple", emoji: "🍎", petals: 5,
    pal: ["#8fba46", "#7fae3c", "#a3c95a", "#6fa233"],
    leaf: { d: "M0 0 C6 -13 26 -13 40 0 C26 13 6 13 0 0Z", size: 1.6 },
  },
  orange: {
    label: "Orange", emoji: "🍊", petals: 5,
    pal: ["#4f8d2c", "#5f9f35", "#417c25", "#74b03d"],
    leaf: { d: "M0 0 C5 -11 24 -12 36 -1 L40 0 L36 1 C24 12 5 11 0 0Z", size: 1.5 },
  },
  cherry: {
    label: "Cherry", emoji: "🍒", petals: 5,
    pal: ["#86b84f", "#6fa042", "#9ccb5e", "#7cae48"],
    leaf: { d: "M0 0 C6 -8 12 -11 18 -10 L20 -12 L26 -9 L28 -11 L33 -6 L40 0 L33 6 L28 11 L26 9 L20 12 L18 10 C12 11 6 8 0 0Z", size: 1.6 },
  },
  gulmohar: {
    label: "Gulmohar", emoji: "🌺", petals: 5,
    pal: ["#7fb53f", "#93c44d", "#6aa335", "#a7d160"],
    leaf: { compound: true, size: 1.8 },
  },
};

// --- Geometry Helpers ---
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const f1 = (n) => n.toFixed(1);
const adj = (hex, k) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const o = k < 1 ? c.map((v) => v * k) : c.map((v) => v + (255 - v) * (k - 1));
  return "#" + o.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
};

const bz = (b, t) => {
  const u = 1 - t;
  return [u * u * b.p0[0] + 2 * u * t * b.c[0] + t * t * b.p1[0], u * u * b.p0[1] + 2 * u * t * b.c[1] + t * t * b.p1[1]];
};
const angAt = (b, t) => {
  const dx = 2 * (1 - t) * (b.c[0] - b.p0[0]) + 2 * t * (b.p1[0] - b.c[0]);
  const dy = 2 * (1 - t) * (b.c[1] - b.p0[1]) + 2 * t * (b.p1[1] - b.c[1]);
  return Math.atan2(dy, dx);
};
const wAt = (b, t) => (b.w0 + (b.w1 - b.w0) * t) * (b.d === 0 ? 1 + 0.35 * Math.exp(-t * 6) : 1);

function taper(b, p, wm) {
  const N = 12, L = [], R = [];
  for (let k = 0; k <= N; k++) {
    const t = (p * k) / N;
    const [x, y] = bz(b, t);
    const a = angAt(b, t);
    const w = (wAt(b, t) * wm) / 2;
    const nx = -Math.sin(a), ny = Math.cos(a);
    L.push(`${f1(x + nx * w)} ${f1(y + ny * w)}`);
    R.push(`${f1(x - nx * w)} ${f1(y - ny * w)}`);
  }
  return `M${L.join("L")}L${R.reverse().join("L")}Z`;
}
function sideLine(b, p, wm, f) {
  const N = 12, pts = [];
  for (let k = 0; k <= N; k++) {
    const t = (p * k) / N;
    const [x, y] = bz(b, t);
    const a = angAt(b, t);
    const w = wAt(b, t) * wm * f;
    pts.push(`${f1(x - Math.sin(a) * w)} ${f1(y + Math.cos(a) * w)}`);
  }
  return `M${pts.join("L")}`;
}

// --- Tree Geometry ---
function buildTree() {
  const branches = [];
  const leaves = [];
  let id = 0, sd = 1;
  const R = () => rnd(sd++);
  const add = (b) => { b.id = id++; branches.push(b); return b; };
  const mk = (par, t, c, e, w0, d) => add({ p0: bz(par, t), c, p1: e, w0, w1: w0 * 0.45, d });

  const A = add({ p0: [392, 1048], c: [500, 860], p1: [462, 630], w0: 104, w1: 56, d: 0 });
  const B = add({ p0: [510, 1048], c: [404, 860], p1: [434, 640], w0: 100, w1: 54, d: 0 });

  mk(A, 1, [545, 520], [648, 360], 42, 1);
  mk(A, 0.98, [490, 470], [480, 240], 34, 1);
  mk(B, 1, [330, 560], [245, 430], 40, 1);
  mk(B, 0.98, [420, 470], [405, 265], 32, 1);
  mk(A, 0.72, [640, 640], [830, 480], 34, 1);
  mk(B, 0.72, [270, 660], [80, 460], 34, 1);

  const grow = (b) => {
    if (b.d >= 4) return;
    const n = b.d === 1 ? 3 : 2;
    const chord = Math.hypot(b.p1[0] - b.p0[0], b.p1[1] - b.p0[1]);
    for (let i = 0; i < n; i++) {
      const t = 0.42 + (i / n) * 0.5 + R() * 0.1;
      const s = bz(b, t);
      const side = i % 2 ? 1 : -1;
      const a = angAt(b, t) + side * (0.5 + R() * 0.45);
      let vx = Math.cos(a) * 0.8, vy = Math.sin(a) * 0.8 - 0.25;
      const vl = Math.hypot(vx, vy); vx /= vl; vy /= vl;
      const len = chord * (0.6 + R() * 0.15);
      const e = [clamp(s[0] + vx * len, 70, 830), clamp(s[1] + vy * len, 80, 720)];
      const bend = (R() - 0.5) * 0.35 * len;
      const c = [(s[0] + e[0]) / 2 - vy * bend, (s[1] + e[1]) / 2 + vx * bend];
      const w0 = wAt(b, t) * 0.62;
      const child = add({ p0: s, c, p1: e, w0, w1: w0 * 0.45, d: b.d + 1 });
      grow(child);
    }
  };
  branches.filter((b) => b.d === 1).forEach(grow);

  branches.forEach((b) => {
    if (b.d < 1) return;
    const n = b.d === 1 ? 3 : 4;
    for (let k = 0; k < n; k++) {
      const t = 1 - k * (0.5 / n);
      const [x, y] = bz(b, t);
      const side = k % 2 ? 1 : -1;
      const a = k === 0 ? angAt(b, 1) + (R() - 0.5) * 0.4 : angAt(b, t) + side * (0.5 + R() * 0.7);
      leaves.push({ x, y, a: (a * 180) / Math.PI, sz: 0.85 + R() * 0.35, ci: Math.floor(R() * 4), th: R(), r: R(), bid: b.id });
    }
  });

  const by = (d) => branches.filter((b) => b.d === d);
  const d2 = by(2), d3 = by(3), d4 = by(4);
  const shuffle = (arr, seed) => arr.map((v, i) => ({ v, k: rnd(i + seed) })).sort((p, q) => p.k - q.k).map((o) => o.v);
  const blobs = [
    ...d3.map((b) => ({ x: b.p1[0], y: b.p1[1], r: 46 + R() * 28, h: R() })),
    ...d2.map((b) => ({ x: b.p1[0], y: b.p1[1], r: 58 + R() * 25, h: R() })),
  ];

  return {
    branches,
    thick: branches.filter((b) => b.d <= 1),
    thin: branches.filter((b) => b.d >= 2),
    leaves, blobs,
    glows: d3.filter((_, i) => i % 2 === 0).map((b) => bz(b, 0.7)),
    perches: by(1).filter((_, i) => i % 2 === 0).map((b) => bz(b, 0.62)),
    flowerPts: shuffle([...d4.map((b) => b.p1), ...d3.map((b) => b.p1)], 11),
    fruitPts: shuffle(d3.map((b) => b.p1), 23),
  };
}
const TREE = buildTree();

const ROOTS = [
  { p0: [418, 990], c: [330, 1030], p1: [215, 1070], w0: 50, w1: 6 },
  { p0: [438, 1000], c: [400, 1050], p1: [300, 1086], w0: 44, w1: 6 },
  { p0: [455, 1005], c: [440, 1060], p1: [400, 1092], w0: 36, w1: 6 },
  { p0: [482, 1000], c: [545, 1050], p1: [600, 1078], w0: 40, w1: 6 },
  { p0: [505, 990], c: [595, 1020], p1: [705, 1062], w0: 46, w1: 6 },
  { p0: [515, 985], c: [650, 985], p1: [770, 1035], w0: 34, w1: 5 },
];
const BARK = ["#a8782f", "#a2722b", "#946628", "#80582a", "#6f4b22"];

const GROUND = (() => {
  const blades = [], dots = [];
  const spot = (i, s) => {
    const x = 450 + (rnd(i + s) - 0.5) * 2 * 385;
    const k = Math.sqrt(1 - Math.pow((x - 450) / 400, 2));
    return [x, 1050 + (rnd(i + s + 50) - 0.5) * 2 * 52 * k];
  };
  const greens = ["#6fa83a", "#5f9a32", "#86bd4a", "#4f8a2b"];
  for (let i = 0; i < 80; i++) {
    const [x, y] = spot(i, 3000);
    const h = 14 + rnd(i) * 22;
    blades.push({ d: `M${f1(x)} ${f1(y)} q3 ${f1(-h * 0.6)} 7 ${f1(-h)} q-1 ${f1(h * 0.55)} -4 ${f1(h)}z`, c: greens[i % 4] });
  }
  for (let i = 0; i < 26; i++) { const [x, y] = spot(i, 7000); dots.push([x, y, 2 + rnd(i) * 2.2]); }
  return { blades, dots };
})();
const SPROUTS = [[290, 1000], [250, 1018], [610, 992], [650, 1006], [180, 1040], [730, 1034], [530, 1070], [330, 1068]];

function petals(n, len, wid, notch = 0.9) {
  let d = "";
  for (let k = 0; k < n; k++) {
    const a = (k * 2 * Math.PI) / n, cs = Math.cos(a), sn = Math.sin(a);
    const P = (x, y) => `${f1(x * cs - y * sn)} ${f1(x * sn + y * cs)}`;
    d += `M0 0C${P(-wid, -len * 0.3)} ${P(-wid * 0.9, -len)} ${P(0, -len * notch)}C${P(wid * 0.9, -len)} ${P(wid, -len * 0.3)} 0 0Z`;
  }
  return d;
}
const dotsPath = (pts) => pts.map(([x, y]) => `M${x} ${y}l.01 0`).join("");
const PETALS5 = petals(5, 11, 6.5, 0.86);
const PETALS_GUL = petals(5, 14, 8.5, 0.84);
const STAMENS = (() => { let d = ""; for (let k = 0; k < 9; k++) { const a = k * 0.7, r = 5 + (k % 3); d += `M0 0L${f1(Math.cos(a) * r)} ${f1(Math.sin(a) * r)}`; } return d; })();
const GUL_STAMENS = "M0 0Q6 -10 12 -17M0 0Q-2 -12 -8 -19M0 0Q9 -6 17 -9M0 0Q-8 -5 -15 -12";
const MANGO_STALK = "M0 0Q-2 -12 0 -22M0 -10Q8 -14 12 -22M0 -14Q-9 -18 -12 -26";
const MANGO_DOTS = dotsPath([[0, -22], [4, -18], [-4, -16], [8, -20], [12, -22], [-8, -22], [-12, -26], [2, -26], [-3, -9], [5, -10], [10, -16], [-6, -12]]);
const COMPOUND_D = (() => {
  let d = "";
  for (let i = 0; i < 7; i++) {
    const x = 4 + i * 5.6;
    for (const s of [-1, 1]) d += `M${f1(x)} 0Q${f1(x + 2)} ${f1(s * -5)} ${f1(x + 8)} ${f1(s * -6.5)}Q${f1(x + 9)} ${f1(s * 1.5)} ${f1(x + 2.5)} 0Z`;
  }
  return d + "M40 0Q44 -3 50 0Q44 3 40 0Z";
})();
const APPLE_D = "M0 -9C-6 -14 -14 -9 -13 0C-12 9 -6 14 0 12C6 14 12 9 13 0C14 -9 6 -14 0 -9Z";
const MANGO_D = "M-3 -16C-12 -12 -13 6 -4 15C4 20 12 12 12 2C12 -8 6 -17 -3 -16Z";
const POD_D = "M-4 -30Q7 0 -1 34L5 34Q14 0 3 -30Z";

function LeafShape({ type, fill }) {
  const L = TYPES[type].leaf;
  if (L.compound)
    return (
      <g>
        <path d={COMPOUND_D} fill={fill} stroke="rgba(30,55,10,.3)" strokeWidth=".5" />
        <path d="M0 0L44 0" stroke="rgba(40,70,15,.55)" strokeWidth="1" />
      </g>
    );
  return (
    <g>
      <path d={L.d} fill={fill} stroke="rgba(40,70,10,.35)" strokeWidth=".8" />
      <path d={L.d} fill="url(#mtLeafHi)" />
      <path d="M1 0L36 0" stroke="rgba(255,255,255,.45)" strokeWidth=".9" />
    </g>
  );
}

function Flower({ type, x, y, s, i }) {
  if (type === "mango")
    return (
      <g transform={`translate(${x} ${y}) rotate(${(rnd(i) - 0.5) * 50}) scale(${s * 1.3})`}>
        <path d={MANGO_STALK} stroke="#7a6a3a" strokeWidth="1.5" fill="none" />
        <path d={MANGO_DOTS} stroke="#e9dc8a" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    );
  const gul = type === "gulmohar";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rnd(i) * 360}) scale(${s * (gul ? 1.4 : 1.25)})`}>
      <path d={gul ? PETALS_GUL : PETALS5} fill={`url(#mtPetal-${type})`} stroke="rgba(90,30,30,.25)" strokeWidth=".6" />
      <path d={gul ? GUL_STAMENS : STAMENS} stroke={gul ? "#c4261a" : "#e5c13d"} strokeWidth="1" fill="none" strokeLinecap="round" />
      <circle r="2.4" fill={gul ? "#ffd54a" : "#e8b830"} />
    </g>
  );
}

function Fruit({ type, x, y, i, s, ripe }) {
  const GREEN = type === "gulmohar" ? "#7fa23a" : "#9bbf4a";
  const shape = (fill, op = 1) => {
    if (type === "apple") return <path d={APPLE_D} fill={fill} opacity={op} />;
    if (type === "orange") return <circle r="12.5" fill={fill} opacity={op} />;
    if (type === "mango") return <path d={MANGO_D} fill={fill} opacity={op} />;
    if (type === "cherry") return (<g opacity={op}><circle cx="-8" cy="4" r="8" fill={fill} /><circle cx="9" cy="6" r="8" fill={fill} /></g>);
    return <path d={POD_D} fill={fill} opacity={op} />;
  };
  const grad = { apple: "url(#mtApple)", orange: "url(#mtOrange)", mango: "url(#mtMango)", cherry: "url(#mtCherry)", gulmohar: "url(#mtPod)" }[type];
  const stalk = type === "cherry" ? "M0 -30Q-6 -14 -8 0M0 -30Q8 -14 9 2" : "M0 -30Q2 -20 0 -10";
  const extra = type === "apple" || type === "orange" ? (
    <ellipse cx="-4" cy="-3" rx="3" ry="4.6" fill="#fff" opacity={0.3 * ripe} transform="rotate(25 -4 -3)" />
  ) : type === "cherry" ? (
    <><circle cx="-10.5" cy="1.5" r="2" fill="#fff" opacity={0.5 * ripe} /><circle cx="6.5" cy="3.5" r="2" fill="#fff" opacity={0.5 * ripe} /></>
  ) : null;
  const rot = type === "mango" ? 14 : type === "gulmohar" ? 8 : 0;
  const base = type === "gulmohar" ? 1 : 1.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * base * (0.85 + rnd(i + 5) * 0.3)})`}>
      <path d={stalk} stroke="#5a6a2a" strokeWidth="1.8" fill="none" />
      <g transform={`rotate(${rot})`}>
        {shape(GREEN)}
        {shape(grad, ripe)}
        {extra}
      </g>
    </g>
  );
}

function Bird({ x, y, flip, delay }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -0.95 : 0.95} 0.95)`}>
      <g className="mt-bob" style={{ animationDelay: `${delay}s` }}>
        <path d="M-14 0L-44 9L-41 15L-12 9Z" fill="#4a6fa5" />
        <ellipse cx="0" cy="0" rx="19" ry="12.5" fill="#5b8bd0" />
        <ellipse cx="3" cy="5" rx="13" ry="7" fill="#f3e3b8" />
        <path d="M-15 -4C-6 -12 8 -10 12 -1C2 0 -8 4 -15 -4Z" fill="#3e6aa8" />
        <circle cx="16" cy="-9" r="8.5" fill="#5b8bd0" />
        <path d="M24 -10L33 -7.5L24 -5Z" fill="#f5a623" className="mt-beak" />
        <circle cx="19.5" cy="-11" r="1.7" fill="#111" />
        <circle cx="20" cy="-11.6" r=".6" fill="#fff" />
        <path d="M-2 12L-3 21M6 12L6 21" stroke="#7a5a2a" strokeWidth="1.8" />
      </g>
    </g>
  );
}

function Butterfly({ cls, c1, c2 }) {
  const fw = "M0 0C6 -28 40 -36 48 -12C50 2 24 8 0 0Z";
  const hw = "M0 1C12 6 36 8 32 26C26 38 6 26 0 7Z";
  const wing = (
    <g>
      <path d={hw} fill={c2} stroke="#1a1410" strokeWidth="1.5" />
      <path d={fw} fill={c1} stroke="#1a1410" strokeWidth="1.6" />
      <path d="M2 -1L40 -18M2 -1L44 -6M3 3L26 20" stroke="#1a1410" strokeWidth=".8" opacity=".6" fill="none" />
      <path d={dotsPath([[44, -9], [41, -19], [36, -26]])} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".9" />
    </g>
  );
  return (
    <g className={`mt-fly ${cls}`}>
      <g transform="scale(.85)">
        <g className="mt-flap">{wing}<g transform="scale(-1 1)">{wing}</g></g>
        <ellipse cx="0" cy="3" rx="1.9" ry="10" fill="#201812" />
        <path d="M0 -7L-5 -17M0 -7L5 -17" stroke="#201812" strokeWidth="1" />
      </g>
    </g>
  );
}

function EarlyStages({ xp, color }) {
  const young = adj(color, 1.2);
  const cot = (r, show) => (
    <g transform={`translate(452 976) rotate(${r})`} style={{ opacity: show ? 1 : 0, transition: "opacity .8s ease-in-out" }}>
      <path d="M0 0C8 -12 26 -12 36 0C26 12 8 12 0 0Z" fill={young} stroke="rgba(30,60,10,.35)" strokeWidth=".8" />
      <path d="M0 0C8 -12 26 -12 36 0C26 12 8 12 0 0Z" fill="url(#mtLeafHi)" />
    </g>
  );
  
  const isEarly = xp < 40;

  return (
    <g style={{ opacity: isEarly ? 1 : 0, transition: "opacity 1s ease-in-out" }}>
      <path d="M360 1054C390 1030 420 1026 452 1026C484 1026 514 1030 544 1054C500 1062 400 1062 360 1054Z" fill="url(#mtSoil)" />
      
      <g style={{ opacity: xp < 10 ? 1 : 0, transition: "opacity .8s" }}>
        <ellipse cx="452" cy="1034" rx="15" ry="9" fill="url(#mtSeed)" transform="rotate(-18 452 1034)" />
      </g>

      <g style={{ opacity: xp >= 10 ? 1 : 0, transition: "opacity .8s" }}>
        <path d="M452 1032Q448 1004 452 976" stroke="url(#mtStem)" strokeWidth="5" fill="none" strokeLinecap="round" />
        {cot(-155, xp >= 20)} 
        {cot(-25, xp >= 30)}  
      </g>
    </g>
  );
}

function useTween(target, ms = 1100) {
  const [v, setV] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    const from = ref.current, t0 = performance.now();
    let raf;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      const val = from + (target - from) * (1 - Math.pow(1 - k, 3));
      ref.current = val; setV(val);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function TreeLayer({ g, type, pal, flowerN, fruitN, birdN }) {
  const cols = useMemo(() => ({
    blob: pal.map((c) => adj(c, 1.05)),
    soft: pal.map((c) => adj(c, 1.3)),
    leaf: pal.map((c) => c),
  }), [pal]);
  if (g < 0.12) return null;

  const P = (d) => clamp((g - 0.1) * 7 - 0.7 * d);
  const wm = 0.18 + 0.82 * Math.pow(g, 1.2);
  const s = 0.3 + 0.62 * g;
  const bp = {};
  TREE.branches.forEach((b) => { bp[b.id] = P(b.d); });
  const dens = TYPES[type].leaf.compound ? 0.55 : 1;
  const leafScale = TYPES[type].leaf.size * (0.7 + 0.3 * g);

  const glowN = Math.floor(TREE.glows.length * clamp(g / 0.8));

  return (
    <g style={{ opacity: clamp((g - 0.1) / 0.06) }} transform={`translate(450 1040) scale(${s}) translate(-450 -1040)`}>
      {ROOTS.map((r, i) => (
        <path key={i} d={taper(r, 1, wm * clamp(P(0) * 1.2))} fill="#9a6a28" stroke="#6b4416" strokeOpacity=".5" />
      ))}
      {TREE.thin.map((b) => {
        const p = bp[b.id];
        if (p <= 0.01) return null;
        return <path key={b.id} d={taper(b, p, wm)} fill={BARK[b.d]} stroke="#6b4416" strokeOpacity=".5" strokeWidth=".8" />;
      })}
      {TREE.thick.map((b) => {
        const p = bp[b.id];
        if (p <= 0.01) return null;
        const big = b.d === 0;
        return (
          <g key={b.id}>
            <path d={taper(b, p, wm)} fill={BARK[b.d]} stroke="#5e3b12" strokeOpacity=".6" strokeWidth="1.4" />
            <path d={sideLine(b, p, wm, -0.22)} stroke="#e0b25c" strokeOpacity=".55" strokeWidth={big ? 7 * wm + 1 : 3} fill="none" strokeLinecap="round" />
            <path d={sideLine(b, p, wm, 0.22)} stroke="#4e300e" strokeOpacity=".4" strokeWidth={big ? 7 * wm + 1 : 3} fill="none" strokeLinecap="round" />
            {big && [-0.34, -0.1, 0.1, 0.34].map((f, k) => (
              <path key={k} d={sideLine(b, p, wm, f)} stroke="#5e3b12" strokeOpacity=".28" strokeWidth="1.4" fill="none" strokeDasharray={`${40 + k * 8} ${12 + k * 4}`} />
            ))}
          </g>
        );
      })}
      <g filter="url(#mtBlur)">
        {TREE.blobs.map((b, i) => {
          const k = clamp((g - 0.3 - b.h * 0.25) * 4);
          if (k <= 0) return null;
          const r = b.r * k * (0.7 + 0.3 * g);
          return (
            <g key={i}>
              <circle cx={b.x} cy={b.y} r={r} fill={cols.blob[i % 4]} opacity=".5" />
              <circle cx={b.x - r * 0.2} cy={b.y - r * 0.25} r={r * 0.55} fill={cols.soft[(i + 1) % 4]} opacity=".5" />
            </g>
          );
        })}
      </g>
      {TREE.leaves.map((l, i) => {
        if (l.r > dens) return null;
        const k = clamp((bp[l.bid] - 0.5 - l.th * 0.2) / 0.3);
        if (k <= 0.02) return null;
        return (
          <g key={i} transform={`translate(${f1(l.x)} ${f1(l.y)}) rotate(${f1(l.a)}) scale(${(leafScale * l.sz * k).toFixed(3)})`}>
            <LeafShape type={type} fill={cols.leaf[l.ci]} />
          </g>
        );
      })}
      {glowN > 0 && TREE.glows.slice(0, glowN).map(([x, y], i) => (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>
          <circle r="22" fill="url(#mtGlow)" className="mt-glow" style={{ animationDelay: `${(i % 6) * 0.4}s` }} />
          <path d="M-9 0L9 0M0 -9L0 9" stroke="#fffbd0" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}

      {/* 🌸 EXACT BADGE COUNT FLOWERS */}
      {flowerN > 0 && TREE.flowerPts.slice(0, flowerN).map(([x, y], i) => {
        const fs = clamp((g - 0.2) / 0.15); 
        return <Flower key={`f${i}`} type={type} x={x + (rnd(i) - 0.5) * 30} y={y + (rnd(i + 3) - 0.5) * 30} i={i} s={fs * (0.9 + rnd(i + 7) * 0.4)} />;
      })}

      {/* 🍎 EXACT BADGE COUNT FRUITS */}
      {fruitN > 0 && TREE.fruitPts.slice(0, fruitN).map(([x, y], i) => {
        const fs = clamp((g - 0.3) / 0.18);
        const ripe = clamp((g - 0.5) / 0.16); 
        return <Fruit key={`r${i}`} type={type} x={x} y={y + 30} i={i} s={fs} ripe={ripe} />;
      })}
      
      {/* 🐦 EXACT BADGE COUNT BIRDS */}
      {birdN > 0 && (
        <g>
          {TREE.perches.slice(0, birdN).map(([x, y], i) => (
            <g key={i}>
              <Bird x={x} y={y - 16} flip={x > 450} delay={i * 0.5} />
              <text className="mt-note" x={x + (x > 450 ? -40 : 30)} y={y - 40} style={{ animationDelay: `${i * 0.9}s` }}>{i % 2 ? "♫" : "♪"}</text>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

// 🌦️ Auto-detect season based on current month
const getSeasonWeather = () => {
  const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
  if (month >= 1 && month <= 4) return "fresh";  // Feb - May (Spring/Summer)
  if (month >= 5 && month <= 8) return "deep";   // Jun - Sep (Monsoon)
  return "autumn";                               // Oct - Jan (Autumn/Winter)
};

// 🌟 MAIN COMPONENT 🌟
export default function MyTree({ xp = 0, type = "apple", badgeCount = 0, playBirdSound = false }) {
  const t = TYPES[type] || TYPES.apple;
  const audio = useRef(null);

  // 🍂 Always auto-apply current season
  const activeWeather = getSeasonWeather();

  const LEAF_MODES = {
    fresh: { pal: t.pal },
    deep: { pal: ["#3f7a2a", "#356d26", "#4f8c34", "#2f6a24"] },
    autumn: { pal: ["#e0a02b", "#d9742a", "#b9472a", "#c9b43d"] }
  };
  const pal = LEAF_MODES[activeWeather]?.pal || t.pal;
  
  // 🌳 TREE SIZE logic (Max 600 XP)
  let targetG = 0;
  if (xp >= 40) {
    targetG = 0.12 + (Math.min(xp - 40, 560) / 560) * 0.88;
  }
  
  const g = useTween(targetG);

  // 🎁 EXACT SEQUENTIAL BADGE REWARD DISTRIBUTOR (Starts ONLY after 300 XP)
  let flowerN = 0, fruitN = 0, butterflyN = 0, birdN = 0;
  
  if (xp >= 300) {
    let b = badgeCount;
    flowerN = Math.min(b, 44); b -= flowerN;
    fruitN = Math.min(b, 18); b -= fruitN;
    butterflyN = Math.min(b, 3); b -= butterflyN;
    birdN = Math.min(b, 3); 
  }

  // 🎶 BIRD SOUND LOGIC
  useEffect(() => {
    // Only play if a bird is unlocked AND the play button is clicked
    if (!playBirdSound || birdN === 0) return;
    
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audio.current) audio.current = new Ctx();
    const ctx = audio.current;
    
    if (ctx.state === "suspended") ctx.resume();
    
    const chirp = () => {
      const n = 3 + Math.floor(Math.random() * 3);
      const base = 2600 + Math.random() * 1400;
      for (let k = 0; k < n; k++) {
        const t0 = ctx.currentTime + k * 0.14;
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(base, t0);
        o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * 0.5), t0 + 0.09);
        gn.gain.setValueAtTime(0.0001, t0);
        gn.gain.exponentialRampToValueAtTime(0.06, t0 + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
        o.connect(gn).connect(ctx.destination);
        o.start(t0); o.stop(t0 + 0.13);
      }
    };
    
    chirp();
    const id = setInterval(chirp, 2200);
    return () => clearInterval(id);
  }, [playBirdSound, birdN]);

  const fallers = useMemo(() => [...Array(12)].map((_, i) => ({ i, x: 120 + rnd(i + 900) * 660, y: 160 + rnd(i + 950) * 330 })), []);

  return (
    <div className="mt-root">
      <style>{css}</style>
      <svg viewBox="0 0 900 1150" className="mt-svg" role="img" aria-label={`${xp} XP ${t.label} tree`}>
        <defs>
          <radialGradient id="mtGround" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8cc152" />
            <stop offset=".78" stopColor="#6fa83a" />
            <stop offset="1" stopColor="#6fa83a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="mtGlow">
            <stop offset="0" stopColor="#fffbd0" stopOpacity="1" />
            <stop offset=".35" stopColor="#ffe66d" stopOpacity=".7" />
            <stop offset="1" stopColor="#ffe66d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mtLeafHi" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".35" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".04" />
            <stop offset="1" stopColor="#000" stopOpacity=".16" />
          </linearGradient>
          <linearGradient id="mtSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5a3a" /><stop offset="1" stopColor="#3f2a17" /></linearGradient>
          <radialGradient id="mtSeed" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#b98550" /><stop offset="1" stopColor="#5a3516" /></radialGradient>
          <linearGradient id="mtStem" gradientUnits="userSpaceOnUse" x1="0" y1="970" x2="0" y2="1034"><stop offset="0" stopColor="#a8d26a" /><stop offset="1" stopColor="#e7efc6" /></linearGradient>
          <radialGradient id="mtApple" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#ff7a6a" /><stop offset=".35" stopColor="#d9261e" /><stop offset="1" stopColor="#8e0f12" /></radialGradient>
          <radialGradient id="mtOrange" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#ffc15a" /><stop offset=".4" stopColor="#ff8c12" /><stop offset="1" stopColor="#c25a05" /></radialGradient>
          <linearGradient id="mtMango" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6c23a" /><stop offset=".5" stopColor="#f0b040" /><stop offset="1" stopColor="#e0602e" /></linearGradient>
          <radialGradient id="mtCherry" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#e0425a" /><stop offset=".4" stopColor="#a8142e" /><stop offset="1" stopColor="#5c0716" /></radialGradient>
          <linearGradient id="mtPod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4524" /><stop offset="1" stopColor="#3d2210" /></linearGradient>
          <radialGradient id="mtPetal-cherry"><stop offset="0" stopColor="#ff7fa6" /><stop offset=".5" stopColor="#ffc2d6" /><stop offset="1" stopColor="#ffe9f0" /></radialGradient>
          <radialGradient id="mtPetal-apple"><stop offset="0" stopColor="#f6a0b8" /><stop offset=".5" stopColor="#fbd6e0" /><stop offset="1" stopColor="#ffffff" /></radialGradient>
          <radialGradient id="mtPetal-orange"><stop offset="0" stopColor="#f6e8a0" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#f2f2ea" /></radialGradient>
          <radialGradient id="mtPetal-gulmohar"><stop offset="0" stopColor="#a8120c" /><stop offset=".5" stopColor="#e8381f" /><stop offset="1" stopColor="#ff6a2a" /></radialGradient>
          <filter id="mtBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        <ellipse cx="450" cy="1050" rx="420" ry="70" fill="url(#mtGround)" />
        {GROUND.blades.map((b, i) => <path key={i} d={b.d} fill={b.c} opacity=".9" />)}
        {SPROUTS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.8 + rnd(i) * 0.5})`}>
            <path d="M0 0Q-14 -10 -10 -28Q4 -18 0 0Z" fill="#7fb347" stroke="rgba(40,70,10,.3)" />
            <path d="M0 0Q14 -12 12 -30Q-2 -20 0 0Z" fill="#93c44d" stroke="rgba(40,70,10,.3)" />
          </g>
        ))}
        <ellipse cx="205" cy="1022" rx="38" ry="21" fill="#b9b3a3" />
        <ellipse cx="196" cy="1014" rx="18" ry="8" fill="#d8d3c4" opacity=".7" />
        <ellipse cx="700" cy="1014" rx="30" ry="17" fill="#b9b3a3" />
        <ellipse cx="755" cy="1022" rx="28" ry="15" fill="#c3bdae" />
        <ellipse cx="345" cy="1062" rx="22" ry="12" fill="#b0aa9a" />
        {GROUND.dots.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f4d03f" opacity=".95" />)}

        <EarlyStages xp={xp} color={pal[0]} />
        
        <TreeLayer g={g} type={type} pal={pal} flowerN={flowerN} fruitN={fruitN} birdN={birdN} />

        {xp >= 300 && g > 0.5 && fallers.map((l) => (
          <g key={l.i} className="mt-fall" style={{ "--x": `${l.x}px`, "--y": `${l.y}px`, animationDelay: `${l.i * 0.9}s`, animationDuration: `${7 + (l.i % 4)}s` }}>
            <g transform={`scale(${(t.leaf.size * 0.55).toFixed(2)})`}><LeafShape type={type} fill={pal[l.i % 4]} /></g>
          </g>
        ))}

        {butterflyN > 0 && (
          <g>
            {butterflyN >= 1 && <Butterfly cls="f1" c1="#ff9f1c" c2="#2b2118" />}
            {butterflyN >= 2 && <Butterfly cls="f2" c1="#6ec1ff" c2="#274690" />}
            {butterflyN >= 3 && <Butterfly cls="f3" c1="#f78fb3" c2="#8e2a62" />}
          </g>
        )}
      </svg>
    </div>
  );
}

const css = `
.mt-root { width: 100%; height: 100%; display: flex; align-items: flex-end; justify-content: center; }
.mt-svg { width: 100%; height: 100%; display: block; overflow: visible; filter: drop-shadow(0 8px 12px rgba(91,123,91,0.25)); }

.mt-glow{animation:mtGlow 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes mtGlow{0%,100%{transform:scale(.8);opacity:.7}50%{transform:scale(1.25);opacity:1}}

.mt-bob{animation:mtBob 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
@keyframes mtBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-4deg)}}
.mt-beak{animation:mtBeak .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:left center}
@keyframes mtBeak{from{transform:rotate(0)}to{transform:rotate(-12deg)}}
.mt-note{font-size:30px;fill:#3e6aa8;opacity:0;animation:mtNote 2.8s ease-out infinite}
@keyframes mtNote{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}

.mt-flap{animation:mtFlap .25s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes mtFlap{from{transform:scaleX(1)}to{transform:scaleX(.35)}}
.mt-fly{transform-box:fill-box}
.mt-fly.f1{animation:mtF1 16s ease-in-out infinite}
.mt-fly.f2{animation:mtF2 20s ease-in-out infinite}
.mt-fly.f3{animation:mtF3 18s ease-in-out infinite}
@keyframes mtF1{0%{transform:translate(80px,700px)}25%{transform:translate(300px,480px)}50%{transform:translate(620px,600px)}75%{transform:translate(780px,380px)}100%{transform:translate(80px,700px)}}
@keyframes mtF2{0%{transform:translate(820px,820px)}30%{transform:translate(560px,700px)}60%{transform:translate(250px,820px)}100%{transform:translate(820px,820px)}}
@keyframes mtF3{0%{transform:translate(150px,300px)}35%{transform:translate(420px,160px)}70%{transform:translate(720px,260px)}100%{transform:translate(150px,300px)}}

.mt-fall{animation:mtFall linear infinite;opacity:0}
@keyframes mtFall{0%{opacity:0;transform:translate(var(--x),var(--y)) rotate(0)}10%{opacity:1}90%{opacity:.9}100%{opacity:0;transform:translate(calc(var(--x) + 70px),calc(var(--y) + 480px)) rotate(240deg)}}
`;