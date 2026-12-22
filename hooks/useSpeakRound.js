"use client";

import { useCallback, useState } from "react";
import useProgress from "@/hooks/useProgress";

const START = { turns: {}, earned: [], celebrating: false };

/**
 * Uma rodada do modo Falar. Cada animal está em "asking", "together" (falar juntos) ou "done".
 * Depois de "done", voltar ao animal não conta de novo.
 */
export default function useSpeakRound(languageId) {
  const { progress, ready, recordCorrect, recordTry } = useProgress();
  const [round, setRound] = useState(START);

  const statusOf = (animalId) => round.turns[animalId] || "asking";
  const setTurn = (animalId, status) => setRound((r) => ({ ...r, turns: { ...r.turns, [animalId]: status } }));

  /** `corrects`: o adulto está corrigindo um "ainda não" do jogo. */
  function markCorrect(animalId, corrects = false) {
    if (statusOf(animalId) === "done") return;
    const celebrating = recordCorrect(languageId, animalId, corrects && statusOf(animalId) === "together");
    setRound((r) => ({ turns: { ...r.turns, [animalId]: "done" }, earned: [...r.earned, animalId], celebrating }));
  }

  function markAgain(animalId) {
    if (statusOf(animalId) === "done") return;
    recordTry(languageId, animalId);
    setTurn(animalId, "together");
  }

  /** Ao sair de um animal ainda aberto, ele volta ao começo. */
  function leave(animalId) {
    if (statusOf(animalId) === "together") setTurn(animalId, "asking");
  }

  return {
    ready,
    mode: progress.mode,
    judge: progress.judge,
    strictness: progress.strictness,
    earned: round.earned,
    /** true do acerto que completou a meta até endCelebration(). */
    celebrating: round.celebrating,
    goal: progress.goal,
    // a meta já recomeçou no armazenamento; na tela ela fica cheia até a comemoração acabar
    filled: round.celebrating ? progress.goal : progress.filled,
    goalsReached: progress.goalsReached,
    statusOf,
    markCorrect,
    markAgain,
    leave,
    endCelebration: useCallback(() => setRound((r) => ({ ...r, celebrating: false })), []),
    restart: useCallback(() => setRound(START), []),
  };
}
