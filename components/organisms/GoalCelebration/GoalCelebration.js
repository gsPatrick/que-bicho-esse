"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/atoms/Button/Button";
import Parrot from "@/components/atoms/Parrot/Parrot";
import { FEATHER_COLORS } from "@/lib/rewards";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./GoalCelebration.module.css";

/** Tela calma da meta completa: o papagaio abre as asas com a pena nova. Só sai com um toque. */
export default function GoalCelebration({ languageId, goalsReached, onNext, nextLabel }) {
  const t = SPEAK_TEXT[languageId];
  const title = useRef(null);
  useEffect(() => title.current?.focus(), []);
  return (
    <main className={styles.page}>
      <h1 ref={title} tabIndex={-1} className={styles.title}>{goalsReached <= FEATHER_COLORS.length ? t.newFeather : t.goalReached}</h1>
      <Parrot mood="celebrate" feathers={goalsReached} className={styles.parrot} />
      <Button variant="primary" onClick={onNext} className={styles.next}>{nextLabel}</Button>
    </main>
  );
}
