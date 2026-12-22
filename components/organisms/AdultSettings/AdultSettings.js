"use client";

import Link from "next/link";
import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import AdultProgress from "@/components/organisms/AdultProgress/AdultProgress";
import useAnimalSound from "@/hooks/useAnimalSound";
import InstallButton from "@/components/organisms/AppShell/InstallButton";
import useSettings from "@/hooks/useSettings";
import useSpeech from "@/hooks/useSpeech";
import { ANIMALS, CATEGORIES } from "@/lib/animals";
import { getLanguage } from "@/lib/i18n";
import styles from "./AdultSettings.module.css";

function Check({ label, ...rest }) {
  return (
    <label className={styles.check}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}

export default function AdultSettings() {
  const { settings, update, ready } = useSettings();
  const sound = useAnimalSound(settings.volume);
  const speechPt = useSpeech("pt", settings.volume);
  const speechEn = useSpeech("en", settings.volume);
  const canSpeak = speechPt.available || speechEn.available;
  const { hidden } = settings;

  function toggleAnimal(id, visible) {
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
        <Check label="Misturar a ordem dos animais" checked={settings.shuffle} onChange={(e) => update({ shuffle: e.target.checked })} />
        <Check label="Animações" checked={settings.animations} onChange={(e) => update({ animations: e.target.checked })} />
        <Check label="Música quando acertar" checked={settings.fanfare} onChange={(e) => update({ fanfare: e.target.checked })} />
        <Check label="Mostrar também em português no modo inglês" checked={settings.showPortuguese} onChange={(e) => update({ showPortuguese: e.target.checked })} />
        {canSpeak && <Check label="Falar o nome quando ele aparecer" checked={settings.speakName} onChange={(e) => update({ speakName: e.target.checked })} />}
        {!speechPt.available && <p className={styles.note}>Este aparelho não tem voz em português instalada, então o jogo não fala os nomes em português.</p>}
        {!speechEn.available && <p className={styles.note}>Este aparelho não tem voz em inglês instalada, então o jogo não fala os nomes em inglês.</p>}
      </section>

      <AdultProgress />

      <section className={styles.block}>
        <h2>Animais e sons</h2>
        <p>Ouça os sons antes de usar com a criança. Desmarque os que incomodam: eles saem do jogo.</p>
        {CATEGORIES.map((category) => (
          <fieldset key={category.id} className={styles.group}>
            <legend>{category.name.pt}</legend>
            <ul className={styles.list}>
              {ANIMALS.filter((a) => a.category === category.id).map((a) => {
                const playing = Boolean(a.sound) && sound.playing === a.sound;
                return (
                  <li key={a.id}>
                    <Check label={a.name.pt} checked={!hidden.includes(a.id)} onChange={(e) => toggleAnimal(a.id, e.target.checked)} />
                    {a.sound && <button type="button" className={styles.listen} aria-label={`${playing ? "Parar" : "Ouvir"} ${a.name.pt}`} onClick={() => (playing ? sound.stop() : sound.play(a.sound))}>
                      <Icon name={playing ? "stop" : "sound"} />
                    </button>}
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
        {hidden.length > 0 && <Button onClick={() => update({ hidden: [] })}>Mostrar todos os animais</Button>}
      </section>

      <Link href="/creditos" className={styles.link}>Créditos das fotos e dos sons</Link>
    </main>
  );
}
