import GLYPHS from "./data/digits.json";
import { numberName } from "./numbers";

/** As contas do tema Números. A pessoa adulta escolhe o nível antes de entrar; cada rodada sorteia PER_ROUND contas. */
export const PER_ROUND = 10;
const MOST = 40; // contas diferentes por nível

export const LEVELS = [
  { id: "facil", name: ["Fácil", "Easy"] },
  { id: "medio", name: ["Médio", "Medium"] },
  { id: "dificil", name: ["Difícil", "Hard"] },
];

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const pairs = (as, bs, keep) => as.flatMap((a) => bs.map((b) => [a, b])).filter(([a, b]) => keep(a, b));
const always = () => true;
// "duas vezes três", e não "dois vezes três"
const times = { 1: "Uma", 2: "Duas" };

/** pairs: [a, b] de cada nível. Fácil vai até 10, com bolinhas para contar; nenhuma conta passa de 100, nem dá resto ou negativo. */
export const OPERATIONS = [
  {
    id: "somar", name: ["Somar", "Adding"], sign: "+", solve: (a, b) => a + b,
    say: (a, b) => [`${numberName(a).pt} mais ${numberName(b).pt}`, `${numberName(a).en} plus ${numberName(b).en}`],
    levels: {
      facil: pairs(range(1, 5), range(1, 5), always),
      medio: pairs(range(2, 10), range(2, 10), (a, b) => a + b > 10),
      dificil: pairs(range(11, 79), range(11, 79), (a, b) => a + b <= 100),
    },
  },
  {
    id: "subtrair", name: ["Subtrair", "Subtracting"], sign: "−", solve: (a, b) => a - b,
    say: (a, b) => [`${numberName(a).pt} menos ${numberName(b).pt}`, `${numberName(a).en} minus ${numberName(b).en}`],
    levels: {
      facil: pairs(range(2, 10), range(1, 5), (a, b) => a > b),
      medio: pairs(range(11, 20), range(2, 9), always),
      dificil: pairs(range(30, 99), range(11, 79), (a, b) => a - b >= 5),
    },
  },
  {
    id: "multiplicar", name: ["Multiplicar", "Multiplying"], sign: "×", solve: (a, b) => a * b,
    say: (a, b) => [`${times[a] || numberName(a).pt} ${a === 1 ? "vez" : "vezes"} ${numberName(b).pt}`, `${numberName(a).en} times ${numberName(b).en}`],
    levels: {
      facil: pairs(range(1, 5), range(1, 5), (a, b) => a * b <= 10),
      medio: pairs(range(2, 5), range(2, 10), (a, b) => a * b > 10),
      dificil: pairs(range(6, 9), range(3, 10), always),
    },
  },
  {
    id: "dividir", name: ["Dividir", "Dividing"], sign: "÷", solve: (a, b) => a / b,
    say: (a, b) => [`${numberName(a).pt} dividido por ${numberName(b).pt}`, `${numberName(a).en} divided by ${numberName(b).en}`],
    levels: {
      facil: pairs(range(2, 10), range(2, 5), (a, b) => a % b === 0),
      medio: pairs(range(11, 50), range(2, 5), (a, b) => a % b === 0 && a / b <= 10),
      dificil: pairs(range(18, 90), range(6, 9), (a, b) => a % b === 0 && a / b >= 3 && a / b <= 10),
    },
  },
];

/** "Misturadas": sorteia entre as quatro contas, no nível escolhido. */
export const MIXED = { id: "misturar", name: ["Misturadas", "Mixed"] };

const GREEN = "#23693f";
const ORANGE = "#d0601f";

/** Desenha em curvas, para aparecer igual em qualquer aparelho. O "?" ocupa o lugar da resposta: nada se mexe quando ela chega. */
function expression(a, sign, b, answer, solved, height) {
  const widthOf = (text) => [...text].reduce((sum, ch) => sum + GLYPHS[ch][0], 0);
  const GAP = 170;
  const last = Math.max(widthOf(String(answer)), widthOf("?"));
  const tokens = [[String(a), GREEN], [sign, GREEN], [String(b), GREEN], ["=", GREEN]];
  const total = tokens.reduce((sum, [text]) => sum + widthOf(text) + GAP, 0) + last;
  const scale = Math.min(630 / total, height / 730);
  let x = 0;
  const draw = (text, color) => [...text].map((ch) => {
    const path = `<path fill="${color}" transform="translate(${x})" d="${GLYPHS[ch][1]}"/>`;
    x += GLYPHS[ch][0];
    return path;
  }).join("");
  const body = tokens.map(([text, color]) => { const out = draw(text, color); x += GAP; return out; }).join("");
  const end = solved ? String(answer) : "?";
  x += (last - widthOf(end)) / 2;
  return { scale, width: total * scale, body: body + draw(end, ORANGE) };
}

/** Grupos de bolinhas do nível fácil: [cor de cada bolinha], com "x" nas que saem. */
function clusters(operation, a, b) {
  const dots = (n, kind) => Array(n).fill(kind);
  if (operation === "somar") return [dots(a, "a"), dots(b, "b")];
  if (operation === "subtrair") return [[...dots(a - b, "a"), ...dots(b, "x")]];
  if (operation === "multiplicar") return Array.from({ length: a }, () => dots(b, "a"));
  return Array.from({ length: b }, () => dots(a / b, "a"));
}

function dotsPicture(operation, a, b) {
  const groups = clusters(operation, a, b);
  const boxed = operation !== "subtrair";
  const columns = (group) => Math.min(5, group.length);
  const units = groups.reduce((sum, g) => sum + columns(g) + 0.7, -0.7);
  const cell = Math.min(62, 610 / units);
  let x = 350 - (units * cell) / 2;
  return groups.map((group) => {
    const cols = columns(group);
    const rows = Math.ceil(group.length / 5);
    const top = 385 - (rows * cell) / 2;
    const box = boxed ? `<rect x="${x - cell * 0.12}" y="${top - cell * 0.12}" width="${cell * (cols + 0.24)}" height="${cell * (rows + 0.24)}" rx="${cell * 0.35}" fill="#fffdf7" stroke="#a9cb8f" stroke-width="3"/>` : "";
    const circles = group.map((kind, i) => {
      const cx = x + ((i % 5) + 0.5) * cell;
      const cy = top + (Math.floor(i / 5) + 0.5) * cell;
      const r = cell * 0.36;
      const circle = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${{ a: "#2f9d4a", b: "#e0702c", x: "#dfe3d2" }[kind]}"/>`;
      return kind === "x" ? `${circle}<path stroke="#8b4a3a" stroke-width="5" stroke-linecap="round" d="M${cx - r * 0.7} ${cy - r * 0.7}L${cx + r * 0.7} ${cy + r * 0.7}M${cx + r * 0.7} ${cy - r * 0.7}L${cx - r * 0.7} ${cy + r * 0.7}"/>` : circle;
    }).join("");
    x += (cols + 0.7) * cell;
    return box + circles;
  }).join("");
}

function picture(operation, level, a, b, answer, solved) {
  const easy = level === "facil";
  const { scale, width, body } = expression(a, operation.sign, b, answer, solved, easy ? 170 : 220);
  const baseline = (easy ? 160 : 250) + 365 * scale;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 500"><path fill="#fdf3c9" d="M0 0h700v500H0z"/><g transform="translate(${350 - width / 2} ${baseline}) scale(${scale})">${body}</g>${easy ? dotsPicture(operation.id, a, b) : ""}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Fica com até MOST contas, espalhadas por toda a lista. */
const spread = (list) => (list.length <= MOST ? list : Array.from({ length: MOST }, (_, i) => list[Math.floor(((i + 0.5) * list.length) / MOST)]));

function build(operation, level, [a, b]) {
  const answer = operation.solve(a, b);
  const [pt, en] = operation.say(a, b);
  const { also, ...name } = numberName(answer);
  return {
    id: `conta-${operation.id}-${a}-${b}`,
    theme: "contas",
    group: `${operation.id}-${level}`,
    name,
    also,
    title: `${a} ${operation.sign} ${b} = ${answer}`,
    // a voz lê a conta; não há gravação
    say: { pt: pt[0] + pt.slice(1).toLowerCase(), en: en[0] + en.slice(1).toLowerCase() },
    sound: null,
    whole: true,
    photo: picture(operation, level, a, b, answer, false),
    solvedPhoto: picture(operation, level, a, b, answer, true),
  };
}

const made = new Map();
/** As contas de um grupo, como "somar-facil". Os desenhos só são feitos quando alguém entra nele. */
export function sumsOf(groupId) {
  const [operationId, level] = groupId.split("-");
  if (operationId === MIXED.id) return OPERATIONS.flatMap((o) => sumsOf(`${o.id}-${level}`));
  if (!made.has(groupId)) {
    const operation = OPERATIONS.find((o) => o.id === operationId);
    made.set(groupId, spread(operation.levels[level]).map((pair) => build(operation, level, pair)));
  }
  return made.get(groupId);
}

export function shuffled(list) {
  const deck = [...list];
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/** PER_ROUND contas sorteadas. Nas misturadas, cada operação aparece pelo menos duas vezes. */
export function drawRound(sums) {
  const piles = shuffled([...new Set(sums.map((s) => s.group))]).map((group) => shuffled(sums.filter((s) => s.group === group)));
  const round = [];
  for (let i = 0; round.length < Math.min(PER_ROUND, sums.length); i += 1) {
    const sum = piles[i % piles.length].pop();
    if (sum) round.push(sum);
  }
  return shuffled(round);
}

export const sumTitle = (id) => {
  const [, operationId, a, b] = id.split("-");
  const operation = OPERATIONS.find((o) => o.id === operationId);
  return operation && `${a} ${operation.sign} ${b} = ${operation.solve(Number(a), Number(b))}`;
};
