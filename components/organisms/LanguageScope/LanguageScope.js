"use client";

import { useEffect } from "react";
import useSettings from "@/hooks/useSettings";

/**
 * Tudo aqui dentro é lido na língua certa pelo leitor de tela.
 * Também lembra a última língua, para a área do adulto saber voltar.
 */
export default function LanguageScope({ language, children }) {
  const { settings, update, ready } = useSettings();

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = language.code;
    return () => { root.lang = previous; };
  }, [language.code]);

  useEffect(() => {
    if (ready && settings.language !== language.id) update({ language: language.id });
  }, [ready, settings.language, language.id, update]);

  return <div lang={language.code}>{children}</div>;
}
