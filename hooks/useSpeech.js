"use client";

import { useCallback, useEffect, useState } from "react";

// Vozes claras primeiro, na ordem de preferência.
const PREFERRED = { pt: ["luciana"], en: ["samantha", "ava"] };
// Vozes de brincadeira do macOS, em inglês e com o nome que aparece no sistema em português.
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|princess|m[áa]s not[íi]cias|boas not[íi]cias|sinos|bolhas|violoncelos|bobo da corte|[óo]rg[ãa]o|sussurro/i;
// Entendíveis, mas robóticas: só quando não há outra.
const ROBOTIC = /^(eddy|flo|fred|grandma|grandpa|junior|kathy|ralph|reed|rocko|sandy|shelley)\b/i;

function pickVoice(voices, languageId) {
  const region = languageId === "pt" ? /br/i : /us/i;
  const names = PREFERRED[languageId];
  const score = (v) => {
    const favorite = names.findIndex((n) => v.name.toLowerCase().startsWith(n));
    return (favorite >= 0 ? 10 - favorite : 0) + (region.test(v.lang.slice(2)) ? 2 : 0) - (ROBOTIC.test(v.name) ? 5 : 0);
  };
  return voices
    .filter((v) => v.localService && v.lang.toLowerCase().startsWith(languageId) && !NOVELTY.test(`${v.name} ${v.voiceURI}`))
    .sort((a, b) => score(b) - score(a))[0] || null;
}

/** Voz do próprio aparelho, na língua pedida ("pt" ou "en"). Sem voz instalada, `available` é false. */
export default function useSpeech(languageId, volume, { keepTalking = false } = {}) {
  const [voice, setVoice] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return undefined;
    const load = () => setVoice(pickVoice(synth.getVoices(), languageId));
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => {
      synth.removeEventListener?.("voiceschanged", load);
      if (!keepTalking) synth.cancel(); // keepTalking: termina a frase mesmo se a tela mudar
    };
  }, [languageId, keepTalking]);

  const speak = useCallback((text) => {
    if (!voice) return;
    const line = new SpeechSynthesisUtterance(text);
    line.voice = voice;
    line.lang = voice.lang;
    line.rate = 0.8;
    line.volume = volume;
    line.onstart = () => setSpeaking(true);
    line.onend = () => setSpeaking(false);
    line.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(line);
  }, [voice, volume]);

  const hush = useCallback(() => window.speechSynthesis?.cancel(), []);
  return { speak, hush, speaking, available: Boolean(voice) };
}
