"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import Parrot from "@/components/atoms/Parrot/Parrot";
import { Sticker, StickerPlace } from "@/components/molecules/Sticker/Sticker";
import useAnimalSound from "@/hooks/useAnimalSound";
import useProgress from "@/hooks/useProgress";
import useSettings from "@/hooks/useSettings";
import useSpeech from "@/hooks/useSpeech";
import { TEXT } from "@/lib/i18n";
import { THEMES, getTheme, itemsOfTheme } from "@/lib/items";
import { hasSticker } from "@/lib/rewards";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./StickerAlbum.module.css";

/** Uma página por tema, cada item no seu lugar, e o papagaio com as penas já ganhas. */
export default function StickerAlbum({ languageId }) {
  const t = SPEAK_TEXT[languageId];
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const { progress, ready } = useProgress();
  const { settings, ready: settingsReady } = useSettings();
  const sound = useAnimalSound(settings.volume);
  const speech = useSpeech(languageId, settings.volume);
  const loaded = ready && settingsReady;
  // o que a pessoa adulta tirou do jogo também sai daqui; a figurinha volta se o item voltar
  const visible = itemsOfTheme(themeId).filter((item) => !settings.hidden.includes(item.id));

  function toggle(item, playing) {
    sound.stop();
    if (!item.sound) speech.speak(item.name[languageId]);
    else if (!playing) sound.play(item.sound);
  }

  return (
    <main className={styles.page} aria-busy={!loaded}>
      <Button href={`/${languageId}`} variant="plain" className={styles.back}><Icon name="back" /> {TEXT[languageId].themes}</Button>
      <header className={styles.header}>
        <h1>{t.album}</h1>
        <Parrot feathers={progress.goalsReached} className={styles.parrot} />
      </header>
      <div role="group" aria-label={TEXT[languageId].themesLabel} className={styles.themes}>
        {THEMES.map((theme) => <Button key={theme.id} variant={theme.id === themeId ? "primary" : "soft"} aria-pressed={theme.id === themeId} onClick={() => { sound.stop(); setThemeId(theme.id); }}>{theme.name[languageId]}</Button>)}
      </div>
      {loaded && getTheme(themeId).groups.map((group) => {
        const items = visible.filter((item) => item.group === group.id);
        return items.length > 0 && (
          <section key={group.id} className={styles.group}>
            <h2>{group.name[languageId]}</h2>
            <ul className={styles.grid}>
              {items.map((item) => {
                if (!hasSticker(progress, item.id)) return <li key={item.id} aria-hidden="true"><StickerPlace /></li>;
                const playing = Boolean(item.sound) && sound.playing === item.sound;
                return (
                  <li key={item.id}>
                    <Sticker animal={item} languageId={languageId} label={t.playSticker(item.name[languageId])} playing={playing} onToggle={() => toggle(item, playing)} />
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
