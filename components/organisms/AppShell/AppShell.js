"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ITEMS, SUMS, THEMES } from "@/lib/items";

const groups = THEMES.flatMap((theme) => [...theme.groups.map((g) => g.id), theme.all]).concat(SUMS.groups.map((g) => g.id));
const PAGES = ["/", "/ajustes/", "/creditos/", ...["pt", "en"].flatMap((l) => [`/${l}/`, `/${l}/album/`, ...THEMES.map((theme) => `/${l}/tema/${theme.id}/`), ...SUMS.operations.map((o) => `/${l}/contas/${o.id}/`), ...groups.map((g) => `/${l}/jogar/${g}/`)])];

const VERSION = process.env.NEXT_PUBLIC_VERSION;

/** Há versão nova publicada? Guarda a página nova e recarrega sozinho. Nunca tenta a mesma versão duas vezes. */
async function updateIfNew() {
  try {
    const response = await fetch(`/versao.txt?${Date.now()}`, { cache: "no-store" });
    const latest = (await response.text()).trim();
    if (!response.ok || !/^\d+$/.test(latest) || latest === VERSION || sessionStorage.getItem("versao") === latest) return;
    const page = await fetch(window.location.pathname, { cache: "reload" });
    if (!page.ok || window.location.pathname.includes("/jogar/")) return;
    if ("caches" in window) await (await caches.open("app-v1")).put(window.location.origin + window.location.pathname, page);
    sessionStorage.setItem("versao", latest);
    window.location.reload();
  } catch {
    // sem internet: continua com a versão guardada
  }
}

/** Comportamento de aplicativo: guarda o jogo no aparelho, mantém a tela acesa e tira o menu do toque longo. */
export default function AppShell() {
  const pathname = usePathname();
  const lastCheck = useRef(0);

  // ao abrir, ao voltar para o app e ao trocar de tela; no meio de uma brincadeira, espera sair dela
  useEffect(() => {
    if (!VERSION || pathname.includes("/jogar/")) return undefined;
    const check = () => {
      if (document.visibilityState !== "visible" || Date.now() - lastCheck.current < 20000) return;
      lastCheck.current = Date.now();
      updateIfNew();
    };
    check();
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, [pathname]);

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
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
      navigator.serviceWorker.ready.then(({ active }) => {
        setTimeout(() => active?.postMessage({ type: "guardar", pages: PAGES, media: ITEMS.flatMap((a) => [a.photo, a.sound]).filter(Boolean) }), 4000);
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
