/* Recortes de papel de cada lugar. Todos apoiam na base do viewBox: é só encostar no chão. */

const Barn = () => (
  <svg viewBox="0 0 210 170">
    <path fill="#e9dcc3" d="M156 60h40v110h-40z" /><path fill="#c9b48f" d="M152 62Q154 34 176 34T200 62z" />
    <path fill="#b8503a" d="M22 170V84L46 46 82 18l36 28 24 38v86z" />
    <path fill="#7d3022" d="M8 88 40 42 82 8l42 34 32 46-14 6-28-42-32-24-32 24-28 42z" />
    <circle cx="82" cy="64" r="12" fill="#fbeed3" />
    <path fill="#fbeed3" d="M54 104h56v66H54z" /><path fill="none" stroke="#b8503a" strokeWidth="6" d="M57 107l50 60M107 107l-50 60M57 107h50v63M57 170v-63" />
  </svg>
);
const Hay = () => (
  <svg viewBox="0 0 230 90">
    <path fill="#e0ad3f" d="M10 90Q8 22 66 22t56 68z" /><path fill="none" stroke="#b9842a" strokeWidth="5" strokeLinecap="round" d="M34 74q6-24 22-32M66 78q0-22 12-34M92 72q-2-12-10-20" />
    <path fill="#f3e6ca" d="M134 40h12v50h-12zM168 40h12v50h-12zM202 40h12v50h-12zM124 52h102v9H124zM124 72h102v9H124z" />
  </svg>
);
const Acacia = () => (
  <svg viewBox="0 0 250 200">
    <path fill="#6e4322" d="M112 200Q122 140 92 84l12-6q18 28 24 52 8-38 38-60l8 10q-34 34-32 120z" />
    <path fill="#8b9440" d="M8 78Q14 40 70 40q20-32 72-26 34-12 62 16 36 4 38 40-10 18-46 12-40 10-84 2-62 10-104-6z" />
    <path fill="#6d7a33" d="M36 78q18-26 58-18 38-14 70 4 32-8 52 16-26 8-52 2-40 8-76 2-32 4-52-6z" />
  </svg>
);
const Rocks = () => (
  <svg viewBox="0 0 170 80">
    <path fill="#b56b32" d="M20 80Q16 34 58 28q40-4 52 52z" /><path fill="#d18a4b" d="M72 80q0-32 32-34 34 0 40 34z" />
  </svg>
);
const Pines = () => (
  <svg viewBox="0 0 200 210">
    <path fill="#6b4a2f" d="M58 180h14v30H58zM142 186h12v24h-12z" />
    <path fill="#2c6b4b" d="M65 8Q82 44 104 66q-10 4-18 2 14 28 36 46-12 4-22 2 12 34 34 66Q66 198 0 182q20-32 30-66-10 2-20-2 22-20 34-46-8 2-18-2Q50 44 65 8z" />
    <path fill="#3f8560" d="M148 76q12 26 28 42-8 3-14 2 12 28 36 68-50 12-100 0 24-40 36-68-8 1-14-2 18-18 28-42z" />
  </svg>
);
const Autumn = () => (
  <svg viewBox="0 0 170 170">
    <path fill="#6b4a2f" d="M66 170V88h12v82z" /><path fill="#d5853a" d="M72 6q52 4 56 58 0 56-54 60Q18 122 16 66 18 10 72 6z" />
    <path fill="none" stroke="#b0642a" strokeWidth="5" strokeLinecap="round" d="M72 108V46M72 84l22-20M72 72 50 54" />
    <path fill="#f7ead0" d="M130 138h12v32h-12z" /><path fill="#c04f3b" d="M108 142q2-32 28-32t30 32q-28 8-58 0z" /><circle cx="126" cy="128" r="5" fill="#f7ead0" /><circle cx="146" cy="126" r="6" fill="#f7ead0" />
  </svg>
);
const Birdhouse = () => (
  <svg viewBox="0 0 130 210">
    <path fill="#8a5a36" d="M58 110h14v100H58z" /><path fill="#e8a13c" d="M26 60h78v66H26z" /><path fill="#b8503a" d="M12 66 65 14l53 52-10 10-43-40-43 40z" />
    <circle cx="65" cy="88" r="15" fill="#4a3324" /><path stroke="#8a5a36" strokeWidth="6" strokeLinecap="round" d="M65 112v10" />
  </svg>
);
const Nest = () => (
  <svg viewBox="0 0 190 100">
    <path fill="#fdf6e6" d="M56 60q0-32 20-32t20 32zM114 60q0-30 18-30t18 30z" /><path fill="#cfe3ee" d="M84 58q0-36 20-36t20 36z" />
    <path fill="#9a6a3f" d="M30 50q74 18 146 0-4 50-72 50T30 50z" /><path fill="none" stroke="#c39360" strokeWidth="5" strokeLinecap="round" d="M44 66q58 14 118 0M58 82q46 8 90-2" />
  </svg>
);
const Boat = () => (
  <svg viewBox="0 0 170 170">
    <path fill="#7a4a2b" d="M78 14h8v122h-8z" /><path fill="#fdf6e6" d="M92 18q56 44 58 96H92z" /><path fill="#e58b4a" d="M72 34v80H26q6-46 46-80z" />
    <path fill="#c2503c" d="M12 126h146q-10 44-40 44H52q-30 0-40-44z" /><path fill="#fdf6e6" d="M14 132h142l-4 10H18z" />
  </svg>
);
const Lighthouse = () => (
  <svg viewBox="0 0 160 220">
    <path fill="#fdf6e6" d="M58 66h44l14 140H44z" /><path fill="#c2503c" d="M55 94h50l3 28H52zM49 150h62l3 28H46z" />
    <path fill="#f3c556" d="M62 38h36v28H62z" /><path fill="#7d3022" d="M52 40 80 12l28 28zM50 62h60v9H50z" />
    <path fill="#5f7d78" d="M6 220q6-30 40-30 22-14 44 0 46-8 62 30z" />
  </svg>
);
const Reeds = () => (
  <svg viewBox="0 0 150 200">
    <path fill="none" stroke="#4f7a35" strokeWidth="7" strokeLinecap="round" d="M52 200Q54 110 44 40M84 200q0-70 8-124" />
    <path fill="#8a5631" d="M33 28q8-10 18-1l6 52q-10 9-20 1zM84 62q9-9 18 1l-3 48q-10 8-19-1z" />
    <path fill="#5f9141" d="M36 200Q30 130 6 96q44 26 48 104zM74 200q2-60 28-88-12 40-6 88zM98 200q8-56 46-78-28 34-26 78z" />
  </svg>
);
const Lotus = () => (
  <svg viewBox="0 0 230 90">
    <path fill="#4f8f56" d="M6 68q8-22 60-22t58 22-58 20Q12 88 6 68z" /><path fill="#6fae68" d="M118 74q8-16 50-16l-8 14 34-12q28 4 30 14-4 16-54 16-46 0-52-16z" />
    <path fill="#e79aa4" d="M66 12q18 22 0 48-18-26 0-48z" /><path fill="#f2b9bb" d="M34 24q26 6 30 38-30-4-30-38zM98 24q-26 6-30 38 30-4 30-38z" /><path fill="#fbdcd6" d="M18 46q28-6 46 18-30 8-46-18zM114 46q-28-6-46 18 30 8 46-18z" />
  </svg>
);
const Daisies = () => (
  <svg viewBox="0 0 180 210">
    <path fill="none" stroke="#4c8a4a" strokeWidth="8" strokeLinecap="round" d="M62 210V74M130 210v-88" />
    <path fill="#5f9f55" d="M62 184Q22 178 10 140q46 4 52 44zM130 196q4-38 44-44-6 40-44 44z" />
    <g fill="#fffaf0">{[0, 45, 90, 135].map((a) => <ellipse key={a} cx="62" cy="56" rx="13" ry="50" transform={`rotate(${a} 62 56)`} />)}</g><circle cx="62" cy="56" r="17" fill="#f0b23c" />
    <path fill="#d65f6d" d="M100 84q14 6 16 14 4-18 14-26 10 8 14 26 2-8 16-14 4 48-30 50-34-2-30-50z" />
  </svg>
);
const Tulips = () => (
  <svg viewBox="0 0 190 120">
    <path fill="none" stroke="#4c8a4a" strokeWidth="7" strokeLinecap="round" d="M44 120V60M96 120V74M146 120V56" />
    <path fill="#e8923f" d="M22 26q10 4 14 10 2-14 8-20 8 6 10 20 4-6 12-10 2 40-22 42-24-2-22-42z" /><path fill="#7fa9c9" d="M78 48q8 2 12 8 2-10 6-16 6 6 8 16 4-6 10-8 2 32-18 34-20-2-18-34z" /><path fill="#d65f6d" d="M124 22q10 4 14 10 2-14 8-20 8 6 10 20 4-6 12-10 2 40-22 42-24-2-22-42z" />
    <path fill="#5f9f55" d="M44 120Q18 114 12 88q30 6 32 32zM146 120q2-24 34-32-4 28-34 32z" />
  </svg>
);
const Sun = ({ fill = "#f4b04a" }) => <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill={fill} /></svg>;
const Cloud = () => <svg viewBox="0 0 200 90"><path fill="#fffdf7" d="M30 86Q4 84 6 62t30-22Q42 8 78 10q26 0 36 24 34-12 48 16 32 0 32 20-2 18-32 16z" /></svg>;

/* Bordas recortadas, 2000 de largura: colinas, copas, ondas e capim. */
const hills = (n, high, low) => {
  const step = 2000 / n;
  const hill = (i) => `C${(i + 0.3) * step} ${low} ${(i + 0.25) * step} ${high} ${(i + 0.5) * step} ${high}S${(i + 0.75) * step} ${low} ${(i + 1) * step} ${low}`;
  return `M0 60V${low}${Array.from({ length: n }, (_, i) => hill(i)).join("")}V60z`;
};
const arcs = (n, bend, base) => `M0 60V${base}${`q${1000 / n} ${bend} ${2000 / n} 0`.repeat(n)}V60z`;
const blades = (n) => {
  const w = 2000 / n;
  return `M0 60V44${Array.from({ length: n }, (_, i) => `L${((i + 0.35 + (i % 3) * 0.12) * w).toFixed(0)} ${10 + ((i * 7) % 5) * 5}L${((i + 1) * w).toFixed(0)} 44`).join("")}V60z`;
};
const LONG = hills(3, 4, 52);
const HILLS = hills(5, 14, 46);

/** tall: figura alta, à esquerda. low: figura baixa, à direita. */
export const HABITATS = {
  fazenda: { far: LONG, near: HILLS, tall: Barn, low: Hay, sky: <Sun /> },
  selva: { far: LONG, near: blades(70), tall: Acacia, low: Rocks, sky: <Sun fill="#ef8f4c" /> },
  floresta: { far: arcs(16, -70, 44), near: HILLS, tall: Pines, low: Autumn, sky: <Sun fill="#f6e7a8" /> },
  aves: { far: arcs(11, -80, 48), near: arcs(26, -50, 44), tall: Birdhouse, low: Nest, sky: <Cloud /> },
  mar: { far: arcs(20, 44, 10), near: arcs(28, 44, 14), tall: Lighthouse, low: Boat, sky: <Cloud /> },
  repteis: { far: hills(9, 26, 36), near: blades(90), tall: Reeds, low: Lotus, sky: <Sun fill="#f7d774" /> },
  insetos: { far: LONG, near: blades(80), tall: Daisies, low: Tulips, sky: <Sun fill="#f8c46a" /> },
  todos: { far: LONG, near: HILLS, tall: Pines, low: Tulips, sky: <Sun fill="#f7cf6b" /> },
};

const Leaf = ({ fill }) => <svg viewBox="0 0 60 60"><path fill={fill} d="M8 52Q4 12 52 8q0 44-44 44z" /><path fill="none" stroke="#fffdf7" strokeOpacity=".6" strokeWidth="3" d="M12 48 40 20" /></svg>;
const Petal = ({ fill }) => <svg viewBox="0 0 60 60"><path fill={fill} d="M30 6q26 26 0 48Q4 32 30 6z" /></svg>;
const Bubble = ({ fill }) => <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill={fill} fillOpacity=".55" stroke="#fffdf7" strokeWidth="4" /></svg>;

/** O que passa devagar pela tela quando o grupo termina. Bolhas sobem; o resto desce. */
export const DRIFTS = {
  fazenda: { Shape: Leaf, colors: ["#d9a23a", "#b8503a", "#7fa653"] },
  selva: { Shape: Leaf, colors: ["#8b9440", "#b56b32", "#e8a13c"] },
  floresta: { Shape: Leaf, colors: ["#d5853a", "#2c6b4b", "#c04f3b"] },
  aves: { Shape: Leaf, colors: ["#d9614a", "#1c5f8c", "#f0b23c"] },
  mar: { Shape: Bubble, colors: ["#a7dbe0", "#fffdf7", "#7cc3c9"], rise: true },
  repteis: { Shape: Petal, colors: ["#e79aa4", "#f2b9bb", "#5f9141"] },
  insetos: { Shape: Petal, colors: ["#d65f6d", "#f0b23c", "#fffaf0"] },
  todos: { Shape: Leaf, colors: ["#d9614a", "#f0b23c", "#2c6b4b"] },
};
