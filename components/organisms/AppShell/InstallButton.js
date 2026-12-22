"use client";

import { useEffect, useState } from "react";
import Button from "@/components/atoms/Button/Button";

/** Aparece só quando o aparelho permite instalar e o jogo ainda não está instalado. */
export default function InstallButton() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const check = () => setReady(Boolean(window.installEvent));
    const done = () => { window.installEvent = null; setReady(false); };
    check();
    window.addEventListener("pode-instalar", check);
    window.addEventListener("appinstalled", done);
    return () => {
      window.removeEventListener("pode-instalar", check);
      window.removeEventListener("appinstalled", done);
    };
  }, []);
  if (!ready) return null;
  return <Button variant="primary" onClick={() => { window.installEvent?.prompt(); window.installEvent = null; setReady(false); }}>Instalar no aparelho</Button>;
}
