"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Parrot from "@/components/atoms/Parrot/Parrot";
import LanguageCard from "@/components/molecules/LanguageCard/LanguageCard";
import useSettings from "@/hooks/useSettings";
import useSpeech from "@/hooks/useSpeech";
import { LANGUAGES, TEXT } from "@/lib/i18n";
import styles from "./Welcome.module.css";

// [quando, fase da cena, pose do papagaio]: voa, pousa de asas abertas, fecha as asas, fala, chama as bandeiras.
const OPENING = [
  [0, "fly", "flying"],
  [2240, "land", "celebrate"],
  [2900, "land", "idle"],
  ...[3500, 4000, 4500, 5000].flatMap((at) => [[at, "talk", "speaking"], [at + 250, "talk", "idle"]]),
  [5400, "flags", "happy"],
];
const OPENING_END = 6500;
const WINGS_TIME = 1300;
const GREETING_TIME = 1100;

/**
 * O papagaio chega, pousa e cumprimenta; depois aparecem as bandeiras.
 * A abertura (html[data-opening], ligada em app/layout.js) é muda e roda toda vez que o app abre do zero; um toque pula.
 * A voz só sai depois de um toque: na bandeira ou no papagaio.
 */
export default function Welcome() {
  const router = useRouter();
  const { settings } = useSettings();
  const speech = {
    pt: useSpeech("pt", settings.volume, { keepTalking: true }),
    en: useSpeech("en", settings.volume, { keepTalking: true }),
  };
  const [pose, setPose] = useState("idle");
  const [phase, setPhase] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    const { dataset } = document.documentElement;
    if (dataset.opening !== "play") return undefined;
    const finish = () => {
      timers.current.forEach(clearTimeout);
      delete dataset.opening;
      setPhase(null);
      setPose("happy");
    };
    const show = (nextPhase, nextPose) => { setPhase(nextPhase); setPose(nextPose); };
    timers.current = [...OPENING.map(([at, ...scene]) => setTimeout(show, at, ...scene)), setTimeout(finish, OPENING_END)];
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  const leaving = useRef(null);
  useEffect(() => () => clearTimeout(leaving.current), []);

  function greet(id) {
    speech[id].speak(TEXT[id].greeting);
  }

  function choose(event, id) {
    if (!speech[id].available || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    if (leaving.current) return;
    greet(id);
    leaving.current = setTimeout(() => router.push(`/${id}`), GREETING_TIME);
  }

  /** Toque no papagaio: abre as asas e cumprimenta de novo. */
  function replay() {
    greet(TEXT[settings.language] ? settings.language : "pt");
    timers.current.forEach(clearTimeout);
    setPose("celebrate");
    timers.current = [setTimeout(setPose, WINGS_TIME, "happy")];
  }

  const speaking = speech.pt.speaking || speech.en.speaking;
  return (
    <div className={styles.welcome} data-phase={phase || undefined}>
      <div className={styles.hello}>
        <div className={styles.perch}>
          <svg viewBox="0 0 300 60" className={styles.branch} aria-hidden="true">
            <path fill="#8a5a36" d="M4 26Q80 14 160 22T296 16Q300 24 296 30Q220 36 160 36T6 40Q0 34 4 26z" />
            <path fill="#6fb072" d="M244 22Q250-2 282 2Q276 26 244 22zM36 34Q26 58 2 56Q6 34 36 34z" />
          </svg>
          <button type="button" className={styles.parrot} aria-label={TEXT.pt.greeting} onClick={replay}>
            <span className={styles.across}><span className={styles.down}><Parrot mood={speaking && pose !== "celebrate" ? "speaking" : pose} /></span></span>
          </button>
        </div>
        <p className={styles.bubble}>
          <span>{TEXT.pt.greeting}</span>
          <span lang="en-US">{TEXT.en.greeting}</span>
        </p>
      </div>
      <h1 className={styles.title}>
        <span>{TEXT.pt.title}</span>
        <span lang="en-US" className={styles.english}>{TEXT.en.title}</span>
      </h1>
      <nav aria-label="Língua / Language" className={styles.languages}>
        {LANGUAGES.map((language) => <LanguageCard key={language.id} language={language} onClick={(event) => choose(event, language.id)} />)}
      </nav>
    </div>
  );
}
