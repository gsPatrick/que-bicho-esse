"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildGrammar } from "@/lib/judgeSpeech";
import { isSupported, listen, loadEngine } from "@/lib/speechEngine";

/**
 * Microfone de um turno. phase: "loading" | "idle" | "listening" | "checking".
 * problem: null, "mic" (negado ou sem microfone) ou "engine" (o motor não abriu).
 * Fecha o microfone ao sair da tela. `enabled` falso não baixa nada.
 */
export default function useListening(languageId, enabled, theme) {
  const [phase, setPhase] = useState("loading");
  const [problem, setProblem] = useState(null);
  const active = useRef(null);
  const ring = useRef(null);
  const grammar = useMemo(() => buildGrammar(languageId, theme), [languageId, theme]);

  useEffect(() => {
    if (!enabled) return undefined;
    let alive = true;
    setProblem(null);
    setPhase("loading");
    if (!isSupported()) setProblem("mic");
    else loadEngine(languageId).then(() => alive && setPhase("idle"), () => alive && setProblem("engine"));
    return () => {
      alive = false;
      active.current?.cancel.abort();
    };
  }, [languageId, enabled]);

  /** Devolve o que foi dito, ou null se nada deve ser avaliado. */
  const start = useCallback(async (secondChance, held = false) => {
    if (active.current) return null;
    const turn = { stop: new AbortController(), cancel: new AbortController(), held, openedAt: 0 };
    active.current = turn;
    const result = await listen({
      languageId,
      grammar,
      secondChance,
      isHeld: () => turn.held,
      stopSignal: turn.stop.signal,
      cancelSignal: turn.cancel.signal,
      onListening: () => { turn.openedAt = performance.now(); setPhase("listening"); },
      onChecking: () => setPhase("checking"),
      onLevel: (level) => ring.current?.style.setProperty("--level", level.toFixed(2)),
    });
    active.current = null;
    setPhase("idle");
    if (result.status === "cancelled") return null;
    if (result.status === "denied") { setProblem("mic"); return null; }
    if (result.status === "failed") return { heard: [] };
    return { heard: result.heard || [], guess: result.guess || [] };
  }, [languageId, grammar]);

  const stop = useCallback(() => active.current?.stop.abort(), []);
  /** Soltou o botão. Se foi só um toque, o microfone continua e fecha sozinho no silêncio. */
  const release = useCallback(() => {
    const turn = active.current;
    if (!turn?.held) return;
    turn.held = false;
    if (turn.openedAt && performance.now() - turn.openedAt > 450) turn.stop.abort();
  }, []);
  const cancel = useCallback(() => active.current?.cancel.abort(), []);

  return { phase, problem, ring, start, stop, release, cancel };
}
