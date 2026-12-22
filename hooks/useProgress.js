"use client";

import { useMemo, useSyncExternalStore } from "react";
import { EMPTY_PROGRESS, addCorrect, addTry, changeGoal, clearProgress, readProgress } from "@/lib/rewards";

const KEY = "que-bicho-e-esse:progresso";
const listeners = new Set();
let current = null;
let stored = true; // false quando o aparelho não deixa gravar: aí vale só a memória

function load() {
  try {
    return { ...readProgress(localStorage.getItem(KEY)) };
  } catch {
    stored = false;
    return current || { ...EMPTY_PROGRESS };
  }
}

function getSnapshot() {
  if (!current) current = load();
  return current;
}

function change(rule) {
  // relê antes de gravar: outra aba pode ter mudado
  const next = rule(stored ? load() : getSnapshot());
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    stored = true;
  } catch {
    stored = false;
  }
  current = next;
  listeners.forEach((notify) => notify());
  return next;
}

function onStorage(event) {
  if (event.key !== KEY && event.key !== null) return;
  current = load();
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  if (!listeners.size) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (!listeners.size) window.removeEventListener("storage", onStorage);
  };
}

const actions = {
  /** Troca mode, judge ou strictness. */
  choose: (patch) => { change((p) => ({ ...p, ...patch })); },
  setGoal: (goal) => { change((p) => changeGoal(p, goal)); },
  /** Devolve true quando esta resposta completou a meta. */
  recordCorrect: (languageId, animalId, corrects) => change((p) => addCorrect(p, languageId, animalId, corrects)).filled === 0,
  recordTry: (languageId, animalId) => { change((p) => addTry(p, languageId, animalId)); },
  reset: () => { change(clearProgress); },
};

/** Progresso do modo Falar, só neste aparelho. Todos os componentes na tela veem a mesma cópia. */
export default function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_PROGRESS);
  return useMemo(() => ({ progress, ready: progress !== EMPTY_PROGRESS, ...actions }), [progress]);
}
