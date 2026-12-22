"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Parrot from "@/components/atoms/Parrot/Parrot";
import playFanfare from "@/lib/fanfare";
import styles from "./Applause.module.css";

const LASTS = 4200;
const COLORS = ["#ffd447", "#ff8f5a", "#ffffff", "#7fd0f5", "#ff9fb8"];
// posições fixas: o acerto comemora sempre do mesmo jeito
const PIECES = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const reach = i % 2 ? 46 : 34;
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, size: 26 + (i % 3) * 12, color: COLORS[i % COLORS.length], heart: i % 4 === 0 };
});
const STAR = "M12 1.8l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.4l-6.4 3.7 1.6-7.1L1.800 9.200 9 8.400z";
const HEART = "M12 21C5 15.500 2 12 2 8.200A5.200 5.200 0 0 1 12 6a5.200 5.200 0 0 1 10 2.200C22 12 19 15.500 12 21z";

/** Acertou! Festa de tela cheia com música e voz. Um toque fecha antes. */
export default function Applause({ praise, name, photo, feathers, volume, music, speak, onDone }) {
  const actions = useRef({});
  actions.current = { speak, onDone };

  useEffect(() => {
    const silence = music ? playFanfare(volume) : () => {};
    const voice = setTimeout(() => actions.current.speak(`${praise} ${name}!`), music ? 1500 : 200);
    const end = setTimeout(() => actions.current.onDone(), LASTS);
    return () => {
      silence();
      clearTimeout(voice);
      clearTimeout(end);
    };
  }, [praise, name, volume, music]);

  return createPortal(
    <div className={styles.party} role="status" onClick={onDone}>
      <div className={styles.rays} aria-hidden="true" />
      {PIECES.map((p, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" className={styles.piece} style={{ "--x": `${p.x}vmax`, "--y": `${p.y}vmax`, width: p.size, color: p.color }}>
          <path fill="currentColor" d={p.heart ? HEART : STAR} />
        </svg>
      ))}
      <div className={styles.hero}>
        <Parrot mood="celebrate" crop="full" feathers={feathers} className={styles.parrot} />
        <img src={photo} alt="" className={styles.photo} />
      </div>
      <p className={styles.praise}>{praise}</p>
      <p className={styles.name}>{name}</p>
    </div>,
    document.body,
  );
}
