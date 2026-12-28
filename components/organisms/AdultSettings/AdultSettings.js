"use client";

import Link from "next/link";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import AdultProgress from "@/components/organisms/AdultProgress/AdultProgress";
import useAnimalSound from "@/hooks/useAnimalSound";
import InstallButton from "@/components/organisms/AppShell/InstallButton";
import useSettings from "@/hooks/useSettings";
import useSpeech from "@/hooks/useSpeech";
import { getLanguage } from "@/lib/i18n";
import { THEMES, itemsOfTheme } from "@/lib/items";
import styles from "./AdultSettings.module.css";

function Check({ label, ...rest }) {
  return (
    <label className={styles.check}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}

/** O que a pessoa adulta precisa saber do som: forte, só do lugar, ou ainda não confirmado. */
function noteOf({ loud, soundKind, unsure }) {
  const notes = [loud && "som forte", soundKind === "ambiente" && "som do lugar", unsure && "conferir"].filter(Boolean);
  return notes.length ? ` (${notes.join(", ")})` : "";
}

export default function AdultSettings() {
  const { settings, update, ready } = useSettings();
  const sound = useAnimalSound(settings.volume);
  const speechPt = useSpeech("pt", settings.volume);
  const speechEn = useSpeech("en", settings.volume);
  const canSpeak = speechPt.available || speechEn.available;
  const { hidden } = settings;

  function toggleItem(id, visible) {
    update({ hidden: visible ? hidden.filter((h) => h !== id) : [...hidden, id] });
  }

  return (
    <main className={styles.page} aria-busy={!ready}>
      <Button href={getLanguage(settings.language) ? `/${settings.language}` : "/"} variant="plain"><Icon name="back" /> Voltar ao jogo</Button>
      <h1>Área do adulto</h1>
      <InstallButton />

      <section className={styles.block}>
        <h2>Durante o jogo</h2>
        <label className={styles.range}>
          <span>Volume: {Math.round(settings.volume * 100)}%</span>
          <input type="range" min="0.05" max="1" step="0.05" value={settings.volume} onChange={(e) => update({ volume: Number(e.target.value) })} />
        </label>
        <p className={styles.note}>No iPhone e no iPad, use os botões de volume do aparelho.</p>
        <Check label="Nome em letras maiúsculas" checked={settings.uppercase} onChange={(e) => update({ uppercase: e.target.checked })} />
        <Check label="Misturar a ordem" checked={settings.shuffle} onChange={(e) => update({ shuffle: e.target.checked })} />
        <Check label="Animações" checked={settings.animations} onChange={(e) => update({ animations: e.target.checked })} />
        <Check label="Música quando acertar" checked={settings.fanfare} onChange={(e) => update({ fanfare: e.target.checked })} />
        <Check label="Mostrar também em português no modo inglês" checked={settings.showPortuguese} onChange={(e) => update({ showPortuguese: e.target.checked })} />
        {canSpeak && <Check label="Falar o nome quando ele aparecer" checked={settings.speakName} onChange={(e) => update({ speakName: e.target.checked })} />}
        {!speechPt.available && <p className={styles.note}>Este aparelho não tem voz em português instalada, então o jogo não fala os nomes em português.</p>}
        {!speechEn.available && <p className={styles.note}>Este aparelho não tem voz em inglês instalada, então o jogo não fala os nomes em inglês.</p>}
      </section>

      <AdultProgress />

      <section className={styles.block}>
        <h2>O que aparece no jogo</h2>
        <p>Toque em um tema para abrir a lista. Ouça os sons antes de usar com a criança e desmarque os que incomodam: eles saem do jogo. “Conferir” marca os sons que ninguém confirmou ainda.</p>
        {THEMES.map((theme) => {
          const items = itemsOfTheme(theme.id);
          return (
            <details key={theme.id} className={styles.theme}>
              <summary>{theme.name.pt} ({items.length})</summary>
              {theme.groups.map((group) => (
                <fieldset key={group.id} className={styles.group}>
                  <legend>{group.name.pt}</legend>
                  <ul className={styles.list}>
                    {items.filter((item) => item.group === group.id).map((item) => {
                      const playing = Boolean(item.sound) && sound.playing === item.sound;
                      return (
                        <li key={item.id}>
                          <Check label={item.name.pt + noteOf(item)} checked={!hidden.includes(item.id)} onChange={(e) => toggleItem(item.id, e.target.checked)} />
                          {item.sound && <button type="button" className={styles.listen} aria-label={`${playing ? "Parar" : "Ouvir"} ${item.name.pt}`} onClick={() => (playing ? sound.stop() : sound.play(item.sound))}>
                            <Icon name={playing ? "stop" : "sound"} />
                          </button>}
                        </li>
                      );
                    })}
                  </ul>
                </fieldset>
              ))}
            </details>
          );
        })}
        {hidden.length > 0 && <Button onClick={() => update({ hidden: [] })}>Mostrar tudo de novo</Button>}
      </section>

      <Link href="/creditos" className={styles.link}>Créditos das fotos e dos sons</Link>
    </main>
  );
}
