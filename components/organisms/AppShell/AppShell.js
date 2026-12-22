"use client";

import { useEffect } from "react";
import { ANIMALS, CATEGORIES } from "@/lib/animals";

const groups = [...CATEGORIES.map((c) => c.id), "todos"];
const PAGES = ["/", "/ajustes/", "/creditos/", ...["pt", "en"].flatMap((l) => [`/${l}/`, `/${l}/album/`, ...groups.map((g) => `/${l}/jogar/${g}/`)])];

/** Comportamento de aplicativo: guarda o jogo no aparelho, mantém a tela acesa e tira o menu do toque longo. */
export default function AppShell() {
  useEffect(() => {
    const keepInstall = (event) => {
      event.preventDefault();
      window.installEvent = event;
      window.dispatchEvent(new Event("pode-instalar"));
    };
    const noMenu = (event) => event.preventDefault();
    const stayAwake = () => { if (document.visibilityState === "visible") navigator.wakeLock?.request("screen").catch(() => {}); };
    window.addEventListener("beforeinstallprompt", keepInstall);
    document.addEventListener("contextmenu", noMenu);
    document.addEventListener("visibilitychange", stayAwake);
    stayAwake();

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
      navigator.serviceWorker.ready.then(({ active }) => {
        setTimeout(() => active?.postMessage({ type: "guardar", pages: PAGES, media: ANIMALS.flatMap((a) => [a.photo, a.sound]).filter(Boolean) }), 4000);
      });
      navigator.storage?.persist?.();
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", keepInstall);
      document.removeEventListener("contextmenu", noMenu);
      document.removeEventListener("visibilitychange", stayAwake);
    };
  }, []);
  return null;
}
