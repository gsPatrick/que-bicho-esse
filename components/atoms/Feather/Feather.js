import styles from "./Feather.module.css";

const VANE = "M12 2C18 7 20 14 18.5 21 17.5 26 14.5 30 12 31.5 9.5 30 6.5 26 5.5 21 4 14 6 7 12 2Z";

/** Sem cor é só o contorno: cheia e vazia se distinguem pela forma, não pela cor. */
export default function Feather({ color }) {
  return (
    <svg viewBox="0 0 24 40" className={styles.feather} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {color ? (
        <g className={styles.fill} stroke="var(--color-ink)">
          <path d={VANE} fill={color} />
          <path d="M12 10v28M12 20l3.5-4M12 25l3.5-4M12 20l-3.5-4M12 25l-3.5-4" />
        </g>
      ) : <path d={VANE} stroke="var(--color-muted)" strokeDasharray="2.5 3" />}
    </svg>
  );
}
