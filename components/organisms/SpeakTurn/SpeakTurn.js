"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import Applause from "@/components/organisms/Applause/Applause";
import NameReveal from "@/components/molecules/NameReveal/NameReveal";
import useListening from "@/hooks/useListening";
import { buildSecondChance, cannotHear, judgeSpeech } from "@/lib/judgeSpeech";
import { TEXT, THEME_TEXT, soundLabel } from "@/lib/i18n";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./SpeakTurn.module.css";

const DOUBLE_TAP = 600; // ms

/**
 * Painel de um animal no modo Falar. Monte com key={animal.id}: sair do animal fecha o microfone.
 * `round` vem de useSpeakRound; `sound` e `speech` são os mesmos do modo Explorar.
 * onMicChange avisa quando o microfone abre e fecha, para o papagaio escutar.
 */
export default function SpeakTurn({ animal, languageId, settings, sound, speech, round, onMicChange, hasBack, onBack, onNext }) {
  const t = SPEAK_TEXT[languageId];
  const prompt = THEME_TEXT[languageId][animal.theme].prompt || t.prompt;
  const name = animal.name[languageId];
  const photo = animal.solvedPhoto || animal.photo;
  const status = round.statusOf(animal.id);
  const [helped, setHelped] = useState(false);
  const [unheard, setUnheard] = useState(false);
  const [party, setParty] = useState(false);
  const steps = useRef(null);
  const lastTry = useRef(-DOUBLE_TAP);
  const wasDone = useRef(status === "done");

  const wordless = cannotHear(animal, languageId);
  const wantsGame = round.judge === "jogo" && !wordless;
  const mic = useListening(languageId, wantsGame, animal.theme);
  const gameJudges = wantsGame && !mic.problem;
  const busy = mic.phase === "listening" || mic.phase === "checking";

  const done = status === "done";
  const together = status === "together";
  const revealed = helped || together || done;
  const isPlaying = Boolean(animal.sound) && sound.playing === animal.sound;
  const praise = t.praise[Math.max(0, round.earned.indexOf(animal.id)) % t.praise.length];

  const reason = (wordless && t.noWord) || (mic.problem === "mic" && t.noMic) || (mic.problem === "engine" && t.noEngine);
  let hint = "";
  if (!done && !busy) {
    if (unheard) hint = t.unheard;
    else if (together) hint = gameJudges ? t.notYet : t.together;
    else if (round.judge === "jogo" && reason) hint = reason;
    else if (helped) hint = prompt;
  }

  useEffect(() => {
    onMicChange(busy);
    return () => onMicChange(false);
  }, [busy, onMicChange]);

  // os botões de avaliar saem da tela: o foco do teclado segue para "Próximo"
  useEffect(() => {
    if (done && !wasDone.current) steps.current?.querySelector("[data-next]")?.focus();
    wasDone.current = done;
  }, [done]);

  function sayName() {
    mic.cancel();
    sound.stop();
    speech.speak(name);
  }

  function showName() {
    setHelped(true);
    if (settings.speakName) sayName();
  }

  function toggleSound() {
    mic.cancel();
    speech.hush();
    if (animal.say) speech.speak(animal.say[languageId]);
    else if (isPlaying) sound.stop();
    else sound.play(animal.sound);
  }

  function accept(byAdult) {
    mic.cancel();
    setUnheard(false);
    sound.stop();
    round.markCorrect(animal.id, byAdult);
    setParty(true);
  }

  // um toque duplo sem querer não vira duas tentativas
  function adultTryAgain(event) {
    if (event.timeStamp - lastTry.current < DOUBLE_TAP) return;
    lastTry.current = event.timeStamp;
    tryAgain();
  }

  function tryAgain() {
    setUnheard(false);
    round.markAgain(animal.id);
    sayName();
  }

  async function speakNow(held) {
    // o microfone nunca abre com o som ou a voz do jogo tocando
    sound.stop();
    speech.hush();
    setUnheard(false);
    const result = await mic.start(round.strictness === "muitofacil" ? buildSecondChance(animal, languageId) : null, held);
    if (!result) return;
    const verdict = judgeSpeech({ heard: result.heard, guess: result.guess, animal, languageId, strictness: round.strictness });
    if (verdict === "right") accept(false);
    else if (verdict === "notYet") tryAgain();
    else setUnheard(true);
  }

  const micText = { loading: t.loading, idle: t.hold, listening: t.listening, checking: t.checking }[mic.phase];

  return (
    <>
      {party && <Applause praise={praise} name={name} photo={photo} feathers={round.goalsReached} volume={settings.volume} music={settings.fanfare} speak={speech.speak} onDone={() => setParty(false)} />}
      <div className={styles.sign}>
        <NameReveal
          question={prompt}
          name={name}
          support={languageId === "en" && settings.showPortuguese ? animal.name.pt : null}
          revealed={revealed}
          uppercase={settings.uppercase}
        />
        <p role="status" className={styles.hint}>{hint}</p>
      </div>

      {/* Lugares fixos: som, resposta, nome. Microfone, botões do adulto e elogio dividem o do meio. */}
      <div className={styles.turn}>
        <Button variant="sunny" className={styles.sound} disabled={!animal.sound && !(animal.say && speech.available)} aria-label={soundLabel(animal, languageId, isPlaying)} aria-pressed={isPlaying} rippling={isPlaying} onClick={toggleSound}>
          <Icon name={isPlaying ? "stop" : "sound"} />
        </Button>

        <div className={styles.answer}>
          {done && <p role="status" className={styles.praise}><img src={photo} alt="" className={styles.sticker} /> {praise}</p>}
          {!done && gameJudges && (
            <Button
              variant={mic.phase === "idle" ? "primary" : "soft"}
              className={`${styles.hold} ${mic.phase === "listening" ? styles.listening : ""}`}
              aria-disabled={mic.phase === "loading" || mic.phase === "checking"}
              onPointerDown={(event) => {
                if (event.button !== 0) return;
                event.currentTarget.setPointerCapture?.(event.pointerId);
                if (mic.phase === "listening") mic.stop();
                else if (mic.phase === "idle") speakNow(true);
              }}
              onPointerUp={mic.release}
              onPointerCancel={mic.release}
              onClick={(event) => { if (event.detail !== 0) return; if (mic.phase === "listening") mic.stop(); else if (mic.phase === "idle") speakNow(false); }}
            >
              <span ref={mic.ring} className={styles.mic}><Icon name="mic" /></span>
              <span aria-live="polite">{micText}</span>
            </Button>
          )}
          {!done && !gameJudges && (
            <div role="group" aria-label={t.adultControls} className={styles.judges}>
              <Button onClick={adultTryAgain}><Icon name="again" /> {t.tryAgain}</Button>
              <Button variant="primary" onClick={() => accept(false)}><Icon name="check" /> {t.correct}</Button>
            </div>
          )}
        </div>

        <Button className={styles.name} aria-label={revealed ? t.hearName : t.showName} disabled={revealed && !speech.available} onClick={revealed ? sayName : showName}>
          <Icon name={revealed ? "speak" : "name"} />
        </Button>
      </div>

      <div ref={steps} className={styles.steps}>
        {hasBack && <Button onClick={onBack}><Icon name="back" /> {TEXT[languageId].back}</Button>}
        <Button data-next onClick={onNext}>{TEXT[languageId].next} <Icon name="next" /></Button>
        {wantsGame && (
          <button type="button" className={styles.override} aria-label={t.countCorrect} disabled={!gameJudges || done} onClick={() => accept(true)}>
            <Icon name="check" /> {t.adult}
          </button>
        )}
      </div>
    </>
  );
}
