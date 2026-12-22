"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Um som por vez. Nunca toca sozinho: só depois de um toque no botão. */
export default function useAnimalSound(volume) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(null);
  const [failed, setFailed] = useState(null);

  const stop = useCallback(() => {
    if (audio.current) {
      audio.current.onended = null;
      audio.current.onerror = null;
      audio.current.pause();
      audio.current = null;
    }
    setPlaying(null);
  }, []);

  const play = useCallback((src) => {
    stop();
    setFailed(null);
    const el = new Audio(src);
    const fail = () => {
      if (audio.current !== el) return;
      setPlaying(null);
      setFailed(src);
    };
    el.volume = volume;
    el.onended = () => setPlaying(null);
    el.onerror = fail;
    audio.current = el;
    setPlaying(src);
    el.play().catch(fail);
  }, [stop, volume]);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);
  useEffect(() => stop, [stop]);

  return { play, stop, playing, failed };
}
