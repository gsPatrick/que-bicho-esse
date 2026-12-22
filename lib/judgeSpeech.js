import { ANIMALS } from "@/lib/animals";

/** Outras formas aceitas, além do nome que aparece na tela. */
const ALSO = {
  pt: {
    cachorro: ["cão", "cachorrinho", "au au"], gato: ["gatinho"], vaca: ["vaquinha"], cavalo: ["cavalinho"], porco: ["porquinho"], ovelha: ["carneiro"],
    cabra: ["bode"], burro: ["burrinho", "jumento"], pato: ["patinho"], galinhadangola: ["galinha"], porquinho: ["porquinho"], onca: ["jaguar", "onça pintada"],
    gorila: ["macaco"], chimpanze: ["macaco"], micoleao: ["mico", "macaco", "mico leão"], macacoprego: ["macaco"], gibao: ["macaco"], babuino: ["macaco"],
    veado: ["veado"], urso: ["ursinho"], pombo: ["pomba"], gralhaazul: ["gralha"], jacare: ["crocodilo"], sapo: ["sapinho", "rã"], ratouro: ["rã", "sapo"],
    cascavel: ["cascavel", "serpente"], joaodebarro: ["joão"], martimpescador: ["martim"],
  },
  en: {
    cachorro: ["doggy", "puppy"], gato: ["kitty", "kitten"], cavalo: ["pony"], porco: ["piggy"], ovelha: ["lamb"], galo: ["chicken"], galinha: ["chicken"], pato: ["ducky"], pintinho: ["baby chick", "chicken"],
    onca: ["leopard"], hipopotamo: ["hippo"], gorila: ["monkey"], chimpanze: ["chimp", "monkey"], bugio: ["monkey"], micoleao: ["monkey", "tamarin"], macacoprego: ["monkey"], gibao: ["monkey"], babuino: ["monkey"],
    bisao: ["buffalo"], coala: ["koala bear"], arara: ["parrot"], periquito: ["parakeet"], pombo: ["dove"], corvo: ["raven"], cardeal: ["cardinal"], gralhaazul: ["jay", "blue jay"], ticotico: ["sparrow"],
    orca: ["killer whale", "whale"], sapo: ["frog"], perereca: ["frog"], ratouro: ["frog"], jacare: ["crocodile"], cascavel: ["rattlesnake"], lagartixa: ["lizard"],
  },
};

// Fora do vocabulário dos modelos (medido no navegador). O motor nunca vai ouvir estas palavras.
const UNKNOWN = {
  pt: ["bugio", "calopsita", "cucaburra", "curicaca", "d'angola", "maritaca", "perereca", "pintinho", "saracura", "seriema"],
  en: ["bellbird", "hornero", "kiskadee", "rufous", "seriema"],
};

// Palavras comuns: sem elas, qualquer fala viraria o bicho mais parecido.
const OTHERS = {
  pt: ["não", "sim", "não sei", "mamãe", "papai", "água", "casa", "bola", "mesa", "carro", "sapato", "banana", "cadeira", "azul", "bicho", "oi", "quero", "gado", "mato", "prato", "rato", "faca", "saco", "bolo", "peixe", "brincar"],
  en: ["no", "yes", "i don't know", "mommy", "daddy", "water", "house", "ball", "table", "car", "shoe", "banana", "chair", "blue", "animal", "hi", "want", "hat", "big", "log", "box", "how", "fish", "play"],
};
const ARTICLES = { pt: ["o", "a", "os", "as", "um", "uma", "é", "e"], en: ["a", "an", "the", "it's", "its", "is"] };

export const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[-–]/g, " ").replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim();
const spoken = (text) => text.toLowerCase().replace(/-/g, " ");

function clean(text, languageId) {
  const articles = ARTICLES[languageId].map(normalize);
  return normalize(text).split(" ").filter((word) => word && word !== "unk" && !articles.includes(word)).join(" ");
}

export const acceptedNames = (animal, languageId) => [animal.name[languageId], ...(ALSO[languageId][animal.id] || [])];

/** O nome na tela tem palavra que o motor não conhece, e nenhuma parte dele basta: o adulto avalia. */
export function cannotHear(animal, languageId) {
  const shown = spoken(animal.name[languageId]);
  const unknown = (text) => text.split(" ").some((word) => UNKNOWN[languageId].includes(word));
  return !acceptedNames(animal, languageId).map(spoken).some((text) => shown.includes(text) && !unknown(text));
}

/** Tudo o que o reconhecedor pode ouvir: todos os bichos, palavras comuns e "desconhecido". */
export function buildGrammar(languageId) {
  const names = ANIMALS.flatMap((animal) => acceptedNames(animal, languageId)).map(spoken);
  const heard = names.filter((name) => !name.split(" ").some((word) => UNKNOWN[languageId].includes(word)));
  return [...new Set([...heard, ...OTHERS[languageId], "[unk]"])];
}

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
const likeness = (a, b) => 1 - distance(a, b) / Math.max(a.length, b.length, 1);

// confidence: o quanto o reconhecedor precisa ter certeza. likeness: letras iguais ao nome.
const RULES = {
  muitofacil: { confidence: 0, likeness: 0.45 },
  facil: { confidence: 0, likeness: 0.6 },
  media: { confidence: 0.6, likeness: 0.8 },
  alta: { confidence: 0.85, likeness: 1 },
};

/** Segunda escuta: o nome certo contra palavras que não se parecem com ele, sem "desconhecido". */
export function buildSecondChance(animal, languageId) {
  const own = acceptedNames(animal, languageId).map(spoken).filter((name) => !name.split(" ").some((word) => UNKNOWN[languageId].includes(word)));
  const others = buildGrammar(languageId).filter((word) => word !== "[unk]" && !own.some((name) => likeness(normalize(name), normalize(word)) >= 0.4 || word.includes(name) || name.includes(word)));
  return [...own, ...others];
}

/**
 * "right", "notYet" ou "unsure". `unsure` nunca conta como erro.
 * `heard`: [{ text, confidence }], na ordem em que foi dito.
 */
export function judgeSpeech({ heard, guess = [], animal, languageId, strictness = "muitofacil" }) {
  const verdict = judgeHeard({ heard, animal, languageId, strictness });
  if (verdict === "right" || strictness !== "muitofacil") return verdict;
  // disse com clareza o nome de outro bicho: não é dúvida de pronúncia
  const own = acceptedNames(animal, languageId).map((name) => clean(name, languageId));
  const others = ANIMALS.map((a) => clean(a.name[languageId], languageId)).filter((name) => !own.some((o) => likeness(o, name) >= 0.5));
  if (heard.some((h) => (h.confidence ?? 1) >= 0.8 && others.includes(clean(h.text, languageId)))) return "notYet";
  const again = guess.map((text) => ` ${clean(text, languageId)} `).join(" ");
  return own.some((name) => again.includes(` ${name} `)) ? "right" : verdict;
}

function judgeHeard({ heard, animal, languageId, strictness }) {
  const rule = RULES[strictness];
  const parts = heard.map((h) => ({ text: clean(h.text, languageId), confidence: h.confidence ?? 1 })).filter((p) => p.text);
  if (!parts.length) return "unsure";

  const targets = acceptedNames(animal, languageId).map((name) => clean(name, languageId));
  const known = new Set([...ANIMALS.map((a) => clean(a.name[languageId], languageId)), ...OTHERS[languageId].map((w) => clean(w, languageId))]);
  let doubtful = false;

  for (const { text, confidence } of parts) {
    // "leão-marinho" não vale como "leão"
    const other = [...known].some((name) => name.includes(" ") && !targets.includes(name) && ` ${text} `.includes(` ${name} `));
    if (!other && targets.some((target) => ` ${text} `.includes(` ${target} `))) {
      if (confidence >= rule.confidence) return "right";
      doubtful = true;
    } else if ((!known.has(text) || (strictness === "muitofacil" && !ANIMALS.some((a) => clean(a.name[languageId], languageId) === text))) && targets.some((target) => likeness(text, target) >= rule.likeness)) {
      return "right";
    }
  }
  return doubtful ? "unsure" : "notYet";
}
