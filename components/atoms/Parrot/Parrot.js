import styles from "./Parrot.module.css";

// Penas ganhas: as 6 primeiras na crista, as outras na cauda. Cores de papel, uma por pena.
const FEATHER_COLORS = ["#d9614a", "#f0a93a", "#3f8fb5", "#e58a9b", "#8a5a9e", "#2f9c8c", "#f3c95a", "#b8503a", "#5fa8d0", "#d97b2e", "#6f9c3a", "#c4527a"];
const CREST_SPOTS = [-6, -30, 18, -52, 40, -72];
const TAIL_SPOTS = [18, 44, 5, 56, 31, -8];
export const MAX_FEATHERS = FEATHER_COLORS.length;

const VIEW = {
  full: "0 0 170 214", // corpo todo, com a cauda
  perched: "8 0 150 182", // pousado em uma borda: a cauda fica escondida atrás dela
  head: "34 8 118 104", // marca
};

/** Asa aberta (a esquerda; a direita é o espelho). Fica recolhida atrás do corpo até ele voar ou comemorar. */
function SpreadWing() {
  return (
    <g className={styles.spread}>
      <g className={styles.flap}>
        <path fill="#3f8fb5" d="M68 90Q20 56-36 58Q-84 62-106 94Q-94 100-84 97Q-94 112-82 119Q-70 120-62 114Q-66 131-50 136Q-38 134-32 126Q-30 144-14 144Q0 140 6 131Q14 148 32 144Q58 138 68 124z" />
        <path fill="#f6cf5c" d="M68 90Q20 56-36 58Q-78 62-94 88Q-50 90-20 111Q20 130 68 121z" />
        <path fill="#2f7a55" d="M68 90Q20 56-36 58Q-68 62-80 78Q-40 80-8 98Q30 115 68 112z" />
      </g>
    </g>
  );
}

/**
 * O papagaio que ouve e repete: marca do jogo e companheiro da criança.
 * mood: "idle" | "flying" (bate as asas) | "listening" | "speaking" | "happy" | "celebrate"
 * feathers: quantas penas coloridas ele já ganhou (0 a 12)
 * crop: "full" | "perched" | "head"
 * Decorativo (aria-hidden). O tamanho vem do CSS de quem usa: a altura é automática.
 */
export default function Parrot({ mood = "idle", feathers = 0, crop = "full", className = "" }) {
  const earned = FEATHER_COLORS.slice(0, Math.max(0, feathers));
  const crest = earned.slice(0, CREST_SPOTS.length);
  const tail = earned.slice(CREST_SPOTS.length);
  const body = crop !== "head";
  return (
    <svg viewBox={VIEW[crop]} className={`${styles.parrot} ${className}`} data-mood={mood} aria-hidden="true" focusable="false">
      {crop === "full" && (
        <g>
          {tail.map((color, i) => <path key={color} fill={color} transform={`rotate(${TAIL_SPOTS[i]} 62 150)`} d="M50 146q-6 34 8 60q18-26 12-60z" />)}
          <path fill="#2f7a55" d="M44 138Q22 172 24 206Q48 196 66 156z" />
          <path fill="#3f8fb5" d="M56 146Q40 178 46 212Q66 196 76 158z" />
          <path fill="#d9614a" d="M68 150Q60 180 70 206Q84 188 86 156z" />
        </g>
      )}
      {body && (
        <>
          <SpreadWing />
          <g transform="translate(158 0) scale(-1 1)"><SpreadWing /></g>
          <path fill="#56a567" d="M46 66Q28 96 32 128Q38 168 76 170Q114 168 118 126Q120 96 112 74z" />
          <path fill="#f6cf5c" d="M112 92Q120 112 116 134Q110 164 80 168Q98 146 94 118Q92 100 98 92z" />
        </>
      )}
      <g className={styles.head}>
        <g className={styles.crest}>
          {crest.map((color, i) => <path key={color} fill={color} transform={`rotate(${CREST_SPOTS[i]} 76 40)`} d="M68 40Q60 18 76 0Q92 18 84 40z" />)}
          <path fill="#2f7a55" d="M58 42Q42 34 42 18Q62 20 72 36z" />
          <path fill="#56a567" d="M66 38Q56 24 64 10Q80 20 84 36z" />
        </g>
        <path className={styles.jaw} fill="#24383c" d="M106 78Q124 80 126 90Q118 100 102 96z" />
        <circle cx="82" cy="66" r="38" fill="#56a567" />
        <path fill="#f6cf5c" d="M84 28Q112 30 119 58Q104 46 86 48Q76 38 84 28z" />
        <ellipse cx="98" cy="66" rx="17" ry="18" fill="#fffdf7" />
        <circle cx="76" cy="84" r="8.5" fill="#e5806a" />
        <path fill="#35505a" d="M109 52Q144 50 146 84Q146 98 138 104Q136 86 108 86Q116 68 109 52z" />
        <path fill="none" stroke="#6d8a92" strokeWidth="4" strokeLinecap="round" d="M122 60Q133 64 136 76" />
        <g className={styles.eyeOpen}>
          <circle cx="99" cy="65" r="8" fill="#20383a" />
          <circle cx="102" cy="62" r="2.6" fill="#fff" />
        </g>
        <path className={styles.eyeSmile} fill="none" stroke="#20383a" strokeWidth="5" strokeLinecap="round" d="M90 68Q98 57 107 68" />
      </g>
      {body && (
        <>
          <g className={styles.wing}>
            <path fill="#2f7a55" d="M44 92Q70 84 84 104Q92 132 58 160Q28 146 32 112Q34 98 44 92z" />
            <path fill="#3f8fb5" d="M37 122Q46 134 74 132Q68 150 58 160Q38 148 37 122z" />
            <path fill="#f0a93a" d="M46 143Q54 148 67 147Q62 155 58 160Q50 155 46 143z" />
          </g>
          <path fill="none" stroke="#d98b2b" strokeWidth="8" strokeLinecap="round" d="M62 168v8M72 168v9M88 167v9M98 166v8" />
        </>
      )}
    </svg>
  );
}
