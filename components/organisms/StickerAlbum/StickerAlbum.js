"use client";

import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import Parrot from "@/components/atoms/Parrot/Parrot";
import { Sticker, StickerPlace } from "@/components/molecules/Sticker/Sticker";
import useAnimalSound from "@/hooks/useAnimalSound";
import useProgress from "@/hooks/useProgress";
import useSettings from "@/hooks/useSettings";
import useSpeech from "@/hooks/useSpeech";
import { ANIMALS, CATEGORIES } from "@/lib/animals";
import { TEXT } from "@/lib/i18n";
import { hasSticker } from "@/lib/rewards";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./StickerAlbum.module.css";

/** Todos os animais por grupo, cada um no seu lugar, e o papagaio com as penas já ganhas. */
export default function StickerAlbum({ languageId }) {
  const t = SPEAK_TEXT[languageId];
  const { progress, ready } = useProgress();
  const { settings, ready: settingsReady } = useSettings();
  const sound = useAnimalSound(settings.volume);
  const speech = useSpeech(languageId, settings.volume);
  const loaded = ready && settingsReady;
  // o que a pessoa adulta tirou do jogo também sai daqui; a figurinha volta se o animal voltar
  const visible = ANIMALS.filter((a) => !settings.hidden.includes(a.id));

  return (
    <main className={styles.page} aria-busy={!loaded}>
      <Button href={`/${languageId}`} variant="plain" className={styles.back}><Icon name="grid" /> {TEXT[languageId].groups}</Button>
      <header className={styles.header}>
        <h1>{t.album}</h1>
        <Parrot feathers={progress.goalsReached} className={styles.parrot} />
      </header>
      {loaded && CATEGORIES.map((category) => {
        const animals = visible.filter((a) => a.category === category.id);
        return animals.length > 0 && (
          <section key={category.id} className={styles.group}>
            <h2>{category.name[languageId]}</h2>
            <ul className={styles.grid}>
              {animals.map((animal) => {
                if (!hasSticker(progress, animal.id)) return <li key={animal.id} aria-hidden="true"><StickerPlace /></li>;
                const playing = Boolean(animal.sound) && sound.playing === animal.sound;
                return (
                  <li key={animal.id}>
                    <Sticker animal={animal} languageId={languageId} label={t.playSticker(animal.name[languageId])} playing={playing} onToggle={() => { sound.stop(); if (!animal.sound) speech.speak(animal.name[languageId]); else if (!playing) sound.play(animal.sound); }} />
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
