"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "que-bicho-e-esse";
const DEFAULTS = { volume: 0.5, uppercase: true, speakName: false, showPortuguese: false, language: null, shuffle: false, animations: true, fanfare: true, hidden: [] };

/** Preferências da pessoa adulta, guardadas só neste aparelho. */
export default function useSettings() {
  const [settings, setSettings] = useState(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setSettings({ ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") });
    } catch {
      // armazenamento bloqueado ou inválido: segue com o padrão
    }
    setReady(true);
  }, []);

  // o CSS lê data-motion="off" (app/globals.css)
  useEffect(() => {
    if (!ready) return;
    if (settings.animations) delete document.documentElement.dataset.motion;
    else document.documentElement.dataset.motion = "off";
  }, [ready, settings.animations]);

  const update = useCallback((patch) => {
    setSettings((current) => {
      const next = { ...current, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // sem armazenamento, vale só até fechar a página
      }
      return next;
    });
  }, []);

  return { settings, update, ready };
}
