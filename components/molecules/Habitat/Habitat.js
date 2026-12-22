import { DRIFTS, HABITATS } from "./art";
import styles from "./Habitat.module.css";

/** Só a figura principal do lugar, para usar nos cartões. */
export function Landmark({ id, className }) {
  const { tall: Tall } = HABITATS[id];
  return <span className={`${styles.art} ${className}`} aria-hidden="true"><Tall /></span>;
}

/**
 * Cenário de papel recortado, parado, atrás de tudo.
 * groundClass posiciona o chão: as camadas e as figuras sobem a partir do topo dele.
 */
export default function Habitat({ id, groundClass }) {
  const { far, near, tall: Tall, low: Low, sky } = HABITATS[id];
  return (
    <>
      <div className={styles.sky} aria-hidden="true"><div className={styles.skyArt}>{sky}</div></div>
      <div className={`${styles.ground} ${groundClass}`} aria-hidden="true">
        <svg className={styles.far} viewBox="0 0 2000 60" preserveAspectRatio="xMidYMin slice"><path d={far} /></svg>
        <div className={`${styles.art} ${styles.tall}`}><Tall /></div>
        <div className={`${styles.art} ${styles.low}`}><Low /></div>
        <svg className={styles.near} viewBox="0 0 2000 60" preserveAspectRatio="xMidYMin slice"><path d={near} /></svg>
        <div className={styles.soil} />
      </div>
    </>
  );
}

const LANES = [8, 68, 28, 88, 48, 16, 78, 38, 94, 58];

/** Fim do grupo: poucas folhas, bolhas ou pétalas passam uma vez, bem devagar, e a tela descansa. */
export function Drift({ id }) {
  const { Shape, colors, rise } = DRIFTS[id];
  return (
    <div className={`${styles.drift} ${rise ? styles.rise : ""}`} aria-hidden="true">
      {LANES.map((x, i) => (
        <span key={x} style={{ "--x": `${x}%`, "--rest": `${10 + ((i * 37) % 78)}%`, "--turn": `${(i * 67) % 180}deg`, "--wait": `${i * 0.9}s`, "--size": `${30 + (i % 3) * 10}px` }}>
          <Shape fill={colors[i % colors.length]} />
        </span>
      ))}
    </div>
  );
}
