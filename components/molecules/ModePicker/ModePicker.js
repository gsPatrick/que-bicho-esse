"use client";

import Icon from "@/components/atoms/Icon/Icon";
import useProgress from "@/hooks/useProgress";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./ModePicker.module.css";

/** Explorar ou Falar. A escolha fica guardada; o marcado tem borda e um sinal, não só cor. */
export default function ModePicker({ languageId }) {
  const t = SPEAK_TEXT[languageId];
  const { progress, ready, choose } = useProgress();
  const options = [
    { id: "explorar", label: t.explore, icon: "explore" },
    { id: "falar", label: t.speak, icon: "mic" },
  ];
  return (
    <fieldset className={styles.picker}>
      <legend className="only-reader">{t.modeLabel}</legend>
      {options.map(({ id, label, icon }) => (
        <label key={id} className={styles.option}>
          <input type="radio" name="modo" checked={ready && progress.mode === id} onChange={() => choose({ mode: id })} className={styles.input} />
          <span className={styles.icon}><Icon name={icon} /></span>
          <span>{label}</span>
          <span className={styles.mark}><Icon name="check" /></span>
        </label>
      ))}
    </fieldset>
  );
}
