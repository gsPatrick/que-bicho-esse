import { spokenIn } from "@/lib/items";

/** Outras formas aceitas, além do nome que aparece na tela. */
const ALSO = {
  pt: {
    cachorro: ["cão", "cachorrinho", "au au"], gato: ["gatinho"], vaca: ["vaquinha"], cavalo: ["cavalinho"], porco: ["porquinho"], ovelha: ["carneiro"],
    cabra: ["bode"], burro: ["burrinho", "jumento"], pato: ["patinho"], galinhadangola: ["galinha"], porquinho: ["porquinho"], onca: ["jaguar", "onça pintada"],
    gorila: ["macaco"], chimpanze: ["macaco"], micoleao: ["mico", "macaco", "mico leão"], macacoprego: ["macaco"], gibao: ["macaco"], babuino: ["macaco"],
    veado: ["veado"], urso: ["ursinho"], pombo: ["pomba"], gralhaazul: ["gralha"], jacare: ["crocodilo"], sapo: ["sapinho", "rã"], ratouro: ["rã", "sapo"],
    cascavel: ["cascavel", "serpente"], joaodebarro: ["joão"], martimpescador: ["martim"],
    tubaraobranco: ["tubarão"], tubaraomartelo: ["tubarão"], tubaraobaleia: ["tubarão"], tartarugamarinha: ["tartaruga"], tartarugagigante: ["tartaruga", "jabuti"], jabuti: ["tartaruga"], caranguejoeremita: ["caranguejo"], siri: ["caranguejo"],
    peixepalhaco: ["peixe", "nemo"], peixecirurgiao: ["peixe"], peixeleao: ["peixe"], baiacu: ["peixe"], atum: ["peixe"], barracuda: ["peixe"], raiamanta: ["raia", "arraia"], arraia: ["raia"], ouricodomar: ["ouriço"], estreladomar: ["estrela"], elefantemarinho: ["foca"], morsa: ["foca"], beluga: ["baleia"], camarao: ["camarãozinho"],
    dragaodecomodo: ["dragão", "lagarto"], dragaobarbudo: ["dragão", "lagarto"], teiu: ["lagarto"], iguanamarinha: ["iguana"], basilisco: ["lagarto"], monstrodegila: ["lagarto", "monstro"], diaboespinhoso: ["lagarto"], crocodilo: ["jacaré"], gavial: ["crocodilo", "jacaré"],
    jiboia: ["cobra"], sucuri: ["cobra"], piton: ["cobra"], naja: ["cobra"], cobracoral: ["cobra"], jararaca: ["cobra"], cobraverde: ["cobra"], cobradomilho: ["cobra"], sapoflecha: ["sapo"], sapoboi: ["sapo"], ra: ["sapo"], raolhosvermelhos: ["rã", "perereca", "sapo"],
    borboletaazul: ["borboleta"], besourorinoceronte: ["besouro"], escaravelho: ["besouro"], tarantula: ["aranha", "tarântula"], mamangava: ["abelha"], abelhasemferrao: ["abelha"], bichopau: ["bicho pau"], esperanca: ["grilo", "gafanhoto"], lesma: ["caracol"], caracol: ["caramujo"],
    pandavermelho: ["panda"], lobogura: ["lobo"], ursopolar: ["urso"], ariranha: ["lontra"], lebre: ["coelho"], coelho: ["coelhinho"], porcoespinho: ["ouriço", "porco"], jaritataca: ["gambá"], diabodatasmania: ["diabo"], bichopreguica: ["preguiça"], javaliafricano: ["javali"], jaguatirica: ["onça", "gato"], orangotango: ["macaco"], mandril: ["macaco"],
    "obj-skate": ["basquete"], // é assim que o modelo escuta "skate" dito em português
    "pais-kr": ["coréia do sul", "coréia"],
    camundongo: ["rato", "ratinho"], rato: ["ratinho"], dromedario: ["camelo"], patomandarim: ["pato"], marreco: ["pato"], bufalo: ["boi"], ema: ["avestruz"], leopardo: ["onça"], guepardo: ["onça", "leopardo"], gazela: ["veado"], impala: ["veado"], antilope: ["veado"],
  },
  en: {
    "pais-st": ["sao tome", "sao tome and principe"],
    cachorro: ["doggy", "puppy"], gato: ["kitty", "kitten"], cavalo: ["pony"], porco: ["piggy"], ovelha: ["lamb"], galo: ["chicken"], galinha: ["chicken"], pato: ["ducky"], pintinho: ["baby chick", "chicken"],
    onca: ["leopard"], hipopotamo: ["hippo"], gorila: ["monkey"], chimpanze: ["chimp", "monkey"], bugio: ["monkey"], micoleao: ["monkey", "tamarin"], macacoprego: ["monkey"], gibao: ["monkey"], babuino: ["monkey"],
    bisao: ["buffalo"], coala: ["koala bear"], arara: ["parrot"], periquito: ["parakeet"], pombo: ["dove"], corvo: ["raven"], cardeal: ["cardinal"], gralhaazul: ["jay", "blue jay"], ticotico: ["sparrow"],
    orca: ["killer whale", "whale"], sapo: ["frog"], perereca: ["frog"], ratouro: ["frog"], jacare: ["crocodile"], cascavel: ["rattlesnake"], lagartixa: ["lizard"],
    tubaraobranco: ["shark", "white shark"], tubaraomartelo: ["shark"], tubaraobaleia: ["shark"], tartarugamarinha: ["turtle"], siri: ["crab"], caranguejoeremita: ["crab"], peixepalhaco: ["fish"], peixecirurgiao: ["fish"], peixeleao: ["fish"], baiacu: ["fish"], atum: ["fish"], barracuda: ["fish"], arraia: ["ray"], raiamanta: ["ray", "manta"], moreia: ["eel"], anemona: ["anemone"], estreladomar: ["star", "sea star"], elefantemarinho: ["seal"], beluga: ["whale"],
    tartarugagigante: ["tortoise", "turtle"], jabuti: ["turtle"], iguanamarinha: ["iguana"], dragaodecomodo: ["dragon", "lizard"], dragaobarbudo: ["dragon", "lizard"], teiu: ["lizard"], basilisco: ["lizard"], monstrodegila: ["lizard", "monster"], diaboespinhoso: ["lizard", "devil"], crocodilo: ["alligator"], gavial: ["crocodile"],
    jiboia: ["snake"], sucuri: ["snake"], piton: ["snake"], naja: ["snake"], cobracoral: ["snake"], jararaca: ["snake", "viper"], cobraverde: ["snake"], cobradomilho: ["snake"], sapoflecha: ["frog"], sapoboi: ["frog"], raolhosvermelhos: ["frog", "tree frog"],
    borboletaazul: ["butterfly"], besourorinoceronte: ["beetle"], escaravelho: ["beetle"], mamangava: ["bee"], abelhasemferrao: ["bee"], percevejo: ["bug"], tatubola: ["bug"], louvadeus: ["mantis"], tarantula: ["spider"],
    pandavermelho: ["panda"], lobogura: ["wolf"], ursopolar: ["bear"], ariranha: ["otter"], lebre: ["rabbit"], coelho: ["bunny"], javali: ["pig", "boar"], javaliafricano: ["pig"], orangotango: ["monkey"], mandril: ["monkey"], dromedario: ["camel"], patomandarim: ["duck"], marreco: ["duck"], rena: ["deer"], diabodatasmania: ["devil"],
  },
};

// Fora do vocabulário dos modelos (medido no navegador). O motor nunca vai ouvir estas palavras.
const UNKNOWN = {
  pt: ["bugio", "calopsita", "cucaburra", "curicaca", "komodo", "caracal", "caranguejeira", "ocapi", "jiboia", "quati", "cutia", "jataí", "tesourinha", "guará", "jabuti", "mamangava", "teiú", "axolote", "jararaca", "jaritataca", "ariranha", "jaguatirica", "gavial", "d'angola", "maritaca", "perereca", "pintinho", "saracura", "seriema", "polónia", "roménia", "tchéquia", "chéquia", "coreia", "vietname", "quénia", "circulador", "busão", "bike", "bici", "bondinho", "metalofone", "acordeom", "maracas", "parafusadeira"],
  en: ["bellbird", "basilisk", "coati", "agouti", "earwig", "stingless", "tegu", "hornero", "kiskadee", "rufous", "seriema", "czechia", "türkiye", "côte", "d'ivoire", "são", "tomé", "príncipe", "maraca"],
};

// Palavras comuns: sem elas, qualquer fala viraria o bicho mais parecido.
const OTHERS = {
  pt: ["não", "sim", "não sei", "mamãe", "papai", "água", "casa", "bola", "mesa", "carro", "sapato", "banana", "cadeira", "azul", "bicho", "oi", "quero", "gado", "mato", "prato", "rato", "faca", "saco", "bolo", "peixe", "brincar"],
  en: ["no", "yes", "i don't know", "mommy", "daddy", "water", "house", "ball", "table", "car", "shoe", "banana", "chair", "blue", "animal", "hi", "want", "hat", "big", "log", "box", "how", "fish", "play"],
};
const ARTICLES = { pt: ["o", "a", "os", "as", "um", "uma", "é", "e"], en: ["a", "an", "the", "it's", "its", "is"] };

export const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[-–]/g, " ").replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim();
const spoken = (text) => text.toLowerCase().replace(/-/g, " ");

// aqui um nome mora dentro do outro ("dois" em "vinte e dois"): só vale a resposta inteira
const isNumeric = (theme) => theme === "numeros" || theme === "contas";

// "um" é artigo, menos quando é o número
function clean(text, languageId, theme) {
  const articles = ARTICLES[languageId].map(normalize).filter((word) => !isNumeric(theme) || !["um", "uma"].includes(word));
  return normalize(text).split(" ").filter((word) => word && word !== "unk" && !articles.includes(word)).join(" ");
}

export const acceptedNames = (animal, languageId) => [animal.name[languageId], ...(animal.also?.[languageId] || []), ...(ALSO[languageId][animal.id] || [])];

/** O nome na tela tem palavra que o motor não conhece, e nenhuma parte dele basta: o adulto avalia. */
export function cannotHear(animal, languageId) {
  const shown = normalize(animal.name[languageId]);
  const unknown = (text) => text.split(" ").some((word) => UNKNOWN[languageId].includes(word));
  return !acceptedNames(animal, languageId).map(spoken).some((text) => shown.includes(normalize(text)) && !unknown(text));
}

/** Tudo o que o reconhecedor pode ouvir: todos os itens do tema, palavras comuns e "desconhecido". */
export function buildGrammar(languageId, theme) {
  const names = spokenIn(theme).flatMap((animal) => acceptedNames(animal, languageId)).map(spoken);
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
  const others = buildGrammar(languageId, animal.theme).filter((word) => word !== "[unk]" && !(isNumeric(animal.theme) ? own.includes(word) : own.some((name) => likeness(normalize(name), normalize(word)) >= 0.4 || word.includes(name) || name.includes(word))));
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
  const own = acceptedNames(animal, languageId).map((name) => clean(name, languageId, animal.theme));
  const others = spokenIn(animal.theme).map((a) => clean(a.name[languageId], languageId, animal.theme)).filter((name) => !own.some((o) => likeness(o, name) >= 0.5));
  if (verdict !== "unsure" && heard.some((h) => (h.confidence ?? 1) >= 0.8 && others.includes(clean(h.text, languageId, animal.theme)))) return "notYet";
  if (isNumeric(animal.theme)) return own.includes(clean(guess.join(" "), languageId, animal.theme)) ? "right" : verdict;
  const again = guess.map((text) => ` ${clean(text, languageId, animal.theme)} `).join(" ");
  return own.some((name) => again.includes(` ${name} `)) ? "right" : verdict;
}

function judgeHeard({ heard, animal, languageId, strictness }) {
  const rule = RULES[strictness];
  const { theme } = animal;
  const names = spokenIn(theme).map((a) => clean(a.name[languageId], languageId, theme));
  const parts = heard.map((h) => ({ text: clean(h.text, languageId, theme), confidence: h.confidence ?? 1 })).filter((p) => p.text);
  if (!parts.length) return "unsure";

  const targets = acceptedNames(animal, languageId).map((name) => clean(name, languageId, theme));
  const known = new Set([...names, ...OTHERS[languageId].map((w) => clean(w, languageId, theme))]);
  let doubtful = false;

  for (const { text, confidence } of parts) {
    // "leão-marinho" não vale como "leão"
    const other = [...known].some((name) => name.includes(" ") && !targets.includes(name) && ` ${text} `.includes(` ${name} `));
    if (!other && targets.some((target) => ` ${text} `.includes(` ${target} `))) {
      if (confidence >= rule.confidence) return "right";
      doubtful = true;
    } else if ((!known.has(text) || (strictness === "muitofacil" && !names.includes(text))) && targets.some((target) => likeness(text, target) >= rule.likeness)) {
      return "right";
    }
  }
  // ouviu só o começo ("vinte" de "vinte e um"): pede de novo, não é erro
  if (isNumeric(theme) && parts.every((p) => targets.some((target) => target.startsWith(`${p.text} `)))) return "unsure";
  return doubtful ? "unsure" : "notYet";
}
