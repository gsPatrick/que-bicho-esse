import { useId } from "react";
import styles from "./Flag.module.css";

/** Estrela de cinco pontas, uma ponta para cima. */
function star([cx, cy, r]) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.382 : r;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)} ${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

// 27 estrelas: [x, y, raio], com o centro da bandeira em 0,0
const BRAZIL_STARS = [
  [-600, -132, 32], [-535, 177, 32], [-625, 243, 25], [-463, 132, 15], [-382, 250, 25], [-404, 323, 21],
  [228, -228, 32], [515, 258, 32], [617, 265, 21], [545, 323, 25], [368, 477, 25], [367, 551, 21],
  [441, 419, 21], [500, 382, 25], [365, 405, 21], [-280, 30, 25], [200, -37, 21], [0, 330, 32],
  [85, 184, 25], [0, 118, 25], [-74, 184, 21], [-37, 235, 15], [220, 495, 25], [283, 430, 21],
  [162, 412, 21], [-295, 390, 32], [0, 575, 11],
].map(star).join("");

// 50 estrelas: nove fileiras alternando 6 e 5
const USA_STARS = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: row % 2 ? 5 : 6 }, (_, col) => star([247 * (row % 2 ? 2 * col + 2 : 2 * col + 1), 210 * (row + 1), 120])),
).flat().join("");

function Brazil() {
  const id = useId();
  return (
    <svg viewBox="-2100 -1470 4200 2940" width="4200" height="2940" className={styles.flag} aria-hidden="true" focusable="false">
      <clipPath id={`${id}globo`}><circle r="735" /></clipPath>
      <path fill="#009440" d="M-2100-1470h4200v2940h-4200z" />
      <path fill="#ffcb00" d="M-1743 0 0 1113 1743 0 0-1113Z" />
      <circle r="735" fill="#302681" />
      <circle cx="-420" cy="1470" r="1732.5" fill="none" stroke="#fff" strokeWidth="105" clipPath={`url(#${id}globo)`} />
      <path id={`${id}lema`} fill="none" d="M-2117 1470A1697 1697 0 0 1 1277 1470" />
      <text fill="#009440" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="92" textAnchor="middle">
        <textPath href={`#${id}lema`} startOffset="58.2%" textLength="1190">ORDEM E PROGRESSO</textPath>
      </text>
      <path fill="#fff" d={BRAZIL_STARS} />
    </svg>
  );
}

function Usa() {
  return (
    <svg viewBox="0 0 7410 3900" width="7410" height="3900" className={styles.flag} aria-hidden="true" focusable="false">
      <path fill="#fff" d="M0 0h7410v3900H0z" />
      <path stroke="#b31942" strokeWidth="300" d={[0, 1, 2, 3, 4, 5, 6].map((i) => `M0 ${150 + i * 600}h7410`).join("")} />
      <path fill="#0a3161" d="M0 0h2964v2100H0z" />
      <path fill="#fff" d={USA_STARS} />
    </svg>
  );
}

const FLAGS = { br: Brazil, us: Usa };

/** Decorativa: o nome da língua sempre aparece escrito ao lado. O tamanho vem de --flag-height. */
export default function Flag({ country }) {
  const Drawing = FLAGS[country];
  return <Drawing />;
}
