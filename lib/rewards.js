/** Regras do modo Falar, sem React e sem navegador: só dados entram e saem. */

const LANGUAGE_IDS = ["pt", "en"];
export const MODES = ["explorar", "falar"];
export const GOAL_SIZES = [3, 5, 10];
export const JUDGES = ["jogo", "adulto"];
export const STRICTNESS = ["muitofacil", "facil", "media", "alta"];

// Mesmas cores e ordem do átomo Parrot. Sem sorteio: a criança pode saber o que vem depois.
export const FEATHER_COLORS = ["#d9614a", "#f0a93a", "#3f8fb5", "#e58a9b", "#8a5a9e", "#2f9c8c", "#f3c95a", "#b8503a", "#5fa8d0", "#d97b2e", "#6f9c3a", "#c4527a"];

/** filled: penas da meta atual. goalsReached: metas completas, cada uma dá uma pena ao papagaio. */
export const EMPTY_PROGRESS = { mode: "explorar", judge: "jogo", strictness: "muitofacil", levels: 2, goal: 5, filled: 0, goalsReached: 0, animals: { pt: {}, en: {} } };

const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
const count = (value) => (Number.isSafeInteger(value) && value > 0 ? value : 0);
const oneOf = (list, value, fallback) => (list.includes(value) ? value : fallback);

function readAnimals(raw) {
  if (!isObject(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).filter(([, item]) => isObject(item)).map(([id, item]) => {
      const correct = count(item.correct);
      return [id, { correct, tries: Math.max(correct, count(item.tries)) }];
    }).filter(([, item]) => item.tries > 0),
  );
}

/** Aceita qualquer coisa que esteja no armazenamento e devolve sempre um progresso válido. */
export function readProgress(text) {
  let raw = null;
  try {
    raw = JSON.parse(text);
  } catch {
    // texto corrompido: começa do zero
  }
  if (!isObject(raw)) return EMPTY_PROGRESS;
  const goal = oneOf(GOAL_SIZES, raw.goal, EMPTY_PROGRESS.goal);
  const animals = isObject(raw.animals) ? raw.animals : {};
  return {
    mode: oneOf(MODES, raw.mode, EMPTY_PROGRESS.mode),
    judge: oneOf(JUDGES, raw.judge, EMPTY_PROGRESS.judge),
    // antes de "muito fácil" existir, "fácil" era o padrão: quem não tem a marca passa para o novo padrão
    strictness: raw.levels === 2 || raw.strictness !== "facil" ? oneOf(STRICTNESS, raw.strictness, EMPTY_PROGRESS.strictness) : EMPTY_PROGRESS.strictness,
    levels: 2,
    goal,
    filled: Math.min(count(raw.filled), goal - 1),
    goalsReached: count(raw.goalsReached),
    // animais que saíram do jogo continuam guardados; quem mostra é que filtra
    animals: Object.fromEntries(LANGUAGE_IDS.map((id) => [id, readAnimals(animals[id])])),
  };
}

export function statsFor(progress, languageId, animalId) {
  const group = progress.animals[languageId];
  return Object.hasOwn(group, animalId) ? group[animalId] : { correct: 0, tries: 0 };
}

function withAttempt(progress, languageId, animalId, correct, tries) {
  const before = statsFor(progress, languageId, animalId);
  const after = { correct: before.correct + correct, tries: before.tries + tries };
  return { ...progress, animals: { ...progress.animals, [languageId]: { ...progress.animals[languageId], [animalId]: after } } };
}

/** "Ainda não": só conta a tentativa para o adulto. Nada diminui. */
export function addTry(progress, languageId, animalId) {
  return withAttempt(progress, languageId, animalId, 0, 1);
}

/**
 * "Certo": conta, enche uma pena e, na última, já guarda a meta completa.
 * `corrects`: o adulto corrigiu o jogo, e aquela tentativa já tinha sido contada.
 */
export function addCorrect(progress, languageId, animalId, corrects = false) {
  const next = withAttempt(progress, languageId, animalId, 1, corrects ? 0 : 1);
  const filled = progress.filled + 1;
  return filled >= progress.goal
    ? { ...next, filled: 0, goalsReached: progress.goalsReached + 1 }
    : { ...next, filled };
}

export function changeGoal(progress, goal) {
  return { ...progress, goal, filled: Math.min(progress.filled, goal - 1) };
}

/** Apaga o que foi conquistado e mantém as escolhas do adulto. */
export function clearProgress(progress) {
  return { ...progress, filled: 0, goalsReached: 0, animals: { pt: {}, en: {} } };
}

/** A figurinha é da criança, não da língua: vale se acertou em qualquer uma. */
export function hasSticker(progress, animalId) {
  return LANGUAGE_IDS.some((id) => statsFor(progress, id, animalId).correct > 0);
}

/** Cor da meta em andamento: é a pena que o papagaio vai ganhar. */
export const goalColor = (goalsReached) => FEATHER_COLORS[goalsReached % FEATHER_COLORS.length];
