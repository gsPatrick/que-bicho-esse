"use client";

import { useEffect, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import Parrot from "@/components/atoms/Parrot/Parrot";
import Habitat, { Drift } from "@/components/molecules/Habitat/Habitat";
import NameReveal from "@/components/molecules/NameReveal/NameReveal";
import GoalFeathers from "@/components/molecules/GoalFeathers/GoalFeathers";
import GoalCelebration from "@/components/organisms/GoalCelebration/GoalCelebration";
import SpeakTurn from "@/components/organisms/SpeakTurn/SpeakTurn";
import useAnimalSound from "@/hooks/useAnimalSound";
import useSettings from "@/hooks/useSettings";
import useSpeakRound from "@/hooks/useSpeakRound";
import useSpeech from "@/hooks/useSpeech";
import { TEXT, THEME_TEXT, soundLabel } from "@/lib/i18n";
import { habitatOf, itemsOfGroup, themeOfGroup } from "@/lib/items";
import { goalColor } from "@/lib/rewards";
import { SPEAK_TEXT } from "@/lib/speakText";
import { drawRound, shuffled } from "@/lib/sums";
import styles from "./AnimalGame.module.css";

function buildDeck(categoryId, { hidden, shuffle }) {
  const deck = itemsOfGroup(categoryId).filter((a) => !hidden.includes(a.id));
  if (themeOfGroup(categoryId).id === "contas") return drawRound(deck);
  return shuffle ? shuffled(deck) : deck;
}

/**
 * Um item por vez (animal, objeto, cor, número ou país): ver, ouvir, falar, conferir o nome.
 * Sem tempo, sem pontos, sem "errou" e sem som automático.
 * No modo Falar, SpeakTurn ocupa o lugar dos botões.
 */
export default function AnimalGame({ categoryId, languageId }) {
  const t = TEXT[languageId];
  const theme = themeOfGroup(categoryId);
  const tt = THEME_TEXT[languageId][theme.id];
  const habitat = habitatOf(categoryId);
  const groupsHref = theme.id === "contas" ? `/${languageId}/contas/${categoryId.split("-")[0]}` : `/${languageId}/tema/${theme.id}`;
  const { settings, ready } = useSettings();
  const sound = useAnimalSound(settings.volume);
  const speech = useSpeech(languageId, settings.volume);
  const round = useSpeakRound(languageId);
  const speaking = round.mode === "falar";
  const [micOpen, setMicOpen] = useState(false);
  const [party, setParty] = useState(false);
  const [deck, setDeck] = useState(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  // de onde a foto nova chega, e a foto que fica embaixo dela na pilha
  const [slide, setSlide] = useState({ from: "right", under: null });

  useEffect(() => {
    if (ready) setDeck(buildDeck(categoryId, settings));
  }, [ready, categoryId, settings]);

  // deixa a próxima foto pronta para a troca ser imediata
  useEffect(() => {
    const next = deck?.[index + 1];
    if (next) new Image().src = next.photo;
  }, [deck, index]);

  // só baixa o som do animal da vez, para o primeiro toque não esperar; nunca toca sozinho
  useEffect(() => {
    const src = deck?.[index]?.sound;
    if (!src) return;
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;
  }, [deck, index]);

  function goTo(position) {
    if (deck[index]) round.leave(deck[index].id);
    round.endCelebration();
    setParty(false);
    sound.stop();
    speech.hush();
    setRevealed(false);
    setSlide({ from: position < index ? "left" : "right", under: deck[index]?.photo });
    setIndex(position);
  }

  // meta completa: o "Próximo" passa primeiro pela comemoração
  const goNext = () => (round.celebrating ? setParty(true) : goTo(index + 1));

  if (!deck || !round.ready) {
    return (
      <main className={styles.page} data-habitat={habitat} aria-busy="true">
        <Habitat id={habitat} groundClass={styles.ground} />
      </main>
    );
  }

  if (party) return <GoalCelebration languageId={languageId} goalsReached={round.goalsReached} onNext={() => goTo(index + 1)} nextLabel={t.next} />;

  const animal = deck[index];
  if (!animal) {
    const earned = speaking ? round.earned.map((id) => deck.find((a) => a.id === id)).filter(Boolean) : [];
    return (
      <main className={`${styles.page} ${styles.finish}`} data-habitat={habitat}>
        <Habitat id={habitat} groundClass={styles.ground} />
        {deck.length > 0 && <Drift id={habitat} />}
        <div className={styles.ending}>
          {deck.length > 0 && (
            <div className={styles.memories}>
              <Parrot mood="celebrate" crop="perched" feathers={round.goalsReached} className={styles.celebrating} />
              {(earned.length ? earned : deck).slice(-3).map((a) => <img key={a.id} src={a.solvedPhoto || a.photo} alt="" />)}
            </div>
          )}
          <h1>{deck.length ? tt.finished : tt.empty}</h1>
          <div className={styles.choices}>
            {deck.length > 0 && <Button variant="primary" onClick={() => { round.restart(); goTo(0); }}>{t.again}</Button>}
            {speaking && <Button href={`/${languageId}/album`} variant="sunny">{SPEAK_TEXT[languageId].album}</Button>}
            <Button href={groupsHref}>{t.otherGroup}</Button>
          </div>
        </div>
      </main>
    );
  }

  const name = animal.name[languageId];
  const isPlaying = Boolean(animal.sound) && sound.playing === animal.sound;
  const failed = Boolean(animal.sound) && sound.failed === animal.sound;
  const done = speaking && round.statusOf(animal.id) === "done";
  const mood = ((isPlaying || micOpen) && "listening") || (speech.speaking && "speaking") || ((revealed || done) && "happy") || "idle";

  function reveal() {
    setRevealed(true);
    if (settings.speakName) {
      sound.stop();
      speech.speak(name);
    }
  }

  return (
    <main className={`${styles.page} ${speaking ? styles.speaking : ""}`} data-habitat={habitat}>
      <Habitat id={habitat} groundClass={styles.ground} />

      <header className={styles.top}>
        <Button href={groupsHref} variant="plain"><Icon name="grid" /> {theme.id === "contas" ? t.levels : t.groups}</Button>
        {speaking && (
          <GoalFeathers
            filled={round.filled}
            goal={round.goal}
            color={goalColor(round.celebrating ? round.goalsReached - 1 : round.goalsReached)}
            label={SPEAK_TEXT[languageId].feathers(round.filled, round.goal)}
          />
        )}
        <p className={styles.count}>{t.count(index + 1, deck.length)}</p>
      </header>

      <div className={styles.stage}>
        <div className={`${styles.picture} ${animal.whole ? styles.whole : ""}`} data-theme={theme.id}>
          <Parrot mood={mood} crop="perched" feathers={round.goalsReached} className={styles.companion} />
          {slide.under && <img src={slide.under} alt="" className={styles.card} />}
          <img key={animal.id} src={(revealed || done) && animal.solvedPhoto ? animal.solvedPhoto : animal.photo} alt={revealed || done ? name : animal.say?.[languageId] || tt.hidden} className={`${styles.card} ${styles[slide.from]}`} />
        </div>
      </div>

      {/* Posições fixas: nenhum botão muda de lugar enquanto o animal está na tela. */}
      <section className={styles.panel} aria-label={theme.name[languageId]}>
        {speaking ? (
          <SpeakTurn
            key={animal.id}
            animal={animal}
            languageId={languageId}
            settings={settings}
            sound={sound}
            speech={speech}
            round={round}
            onMicChange={setMicOpen}
            hasBack={index > 0}
            onBack={() => goTo(index - 1)}
            onNext={goNext}
          />
        ) : (
          <>
            <div className={styles.sign}>
              <NameReveal
                question={tt.question}
                name={name}
                support={languageId === "en" && settings.showPortuguese ? animal.name.pt : null}
                revealed={revealed}
                uppercase={settings.uppercase}
              />
            </div>

            <div className={styles.main}>
              {animal.sound && <Button variant="sunny" aria-pressed={isPlaying} rippling={isPlaying} onClick={() => { speech.hush(); if (isPlaying) sound.stop(); else sound.play(animal.sound); }}>
                <Icon name={isPlaying ? "stop" : "sound"} />
                {failed ? <span role="status" className={styles.error}>{t.soundFailed}</span> : soundLabel(animal, languageId, isPlaying)}
              </Button>}
              {animal.say && speech.available && <Button variant="sunny" onClick={() => speech.speak(animal.say[languageId])}><Icon name="sound" /> {tt.sound}</Button>}
              <Button
                variant="primary"
                disabled={revealed && !speech.available}
                onClick={revealed ? () => { sound.stop(); speech.speak(name); } : reveal}
              >
                {revealed ? tt.hearAnswer || t.hearName : tt.answer || t.showName}
              </Button>
            </div>

            <div className={styles.pair}>
              <Button disabled={index === 0} onClick={() => goTo(index - 1)}><Icon name="back" /> {t.back}</Button>
              <Button onClick={() => goTo(index + 1)}>{t.next} <Icon name="next" /></Button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
