import { ANIMALS, CATEGORIES } from "./animals";
import { COLORS, COLOR_GROUPS } from "./colors";
import { NUMBERS, NUMBER_GROUPS, numberName } from "./numbers";
import { LEVELS, MIXED, OPERATIONS, sumsOf } from "./sums";
import countries from "./data/countries.json";
import objects from "./data/objects.json";

/**
 * Tudo que aparece no jogo. Tema (Animais) > grupo (Fazenda) > item (Vaca).
 * Para criar um tema: uma entrada em THEMES e em ITEMS, os textos em lib/i18n.js,
 * a cor em app/habitats.css e o cenário em components/molecules/Habitat/art.js.
 */
const both = ([pt, en]) => ({ pt, en });
const named = (groups) => groups.map((g) => ({ ...g, name: both(g.name) }));

export const THEMES = [
  { id: "animais", name: both(["Animais", "Animals"]), all: "todos", covers: ["vaca", "leao", "arara", "orca"], groups: CATEGORIES },
  { id: "objetos", name: both(["Objetos", "Objects"]), all: "objetos", covers: objects.groups.map((g) => g.cover).slice(0, 4), groups: named(objects.groups) },
  { id: "cores", name: both(["Cores", "Colors"]), all: "cores", covers: ["cor-vermelho", "cor-amarelo", "cor-azul", "cor-verde"], groups: named(COLOR_GROUPS) },
  { id: "numeros", name: both(["Números", "Numbers"]), all: "numeros", covers: ["num-1", "num-2", "num-3", "num-4"], groups: named(NUMBER_GROUPS) },
  { id: "paises", name: both(["Países", "Countries"]), all: "paises", covers: ["pais-br", "pais-us", "pais-jp", "pais-pt"], groups: named(countries.groups) },
];

const drawn = (theme) => ({ id, group, alsoIn = [], name, also, silent }) => ({ id, theme, group, alsoIn, name: both(name), also, whole: true, photo: `/fotos/${id}.svg`, sound: silent ? null : `/sons/${id}.mp3` });

/** whole: a figura aparece inteira, sem corte. soundKind "ambiente": é o som do lugar, não do bicho. */
export const ITEMS = [
  ...ANIMALS.map(({ category, ...animal }) => ({ ...animal, theme: "animais", group: category, alsoIn: [] })),
  ...objects.items.map(({ id, group, name, also, loud, sure }) => ({ id, theme: "objetos", group, alsoIn: [], name: both(name), also, loud, unsure: sure === false, photo: `/fotos/${id}.webp`, sound: `/sons/${id}.mp3` })),
  ...COLORS.map(drawn("cores")),
  ...NUMBERS.map(drawn("numeros")),
  ...countries.items.map((c) => ({ ...drawn("paises")({ ...c, silent: !c.sound }), unsure: c.sure === false })),
];

/** As contas ficam dentro do tema Números, mas não entram em "Todos os números" nem no álbum. */
export const SUMS = {
  id: "contas",
  name: both(["Contas", "Math"]),
  operations: [...OPERATIONS, MIXED].map(({ id, name }) => ({ id, name: both(name) })),
  groups: [...OPERATIONS, MIXED].flatMap((o) => LEVELS.map((level) => ({ id: `${o.id}-${level.id}`, operation: o.id, name: both([`${o.name[0]}: ${level.name[0].toLowerCase()}`, `${o.name[1]}: ${level.name[1].toLowerCase()}`]), level: both(level.name) }))),
};

const byId = new Map(ITEMS.map((item) => [item.id, item]));
export const getItem = (id) => byId.get(id);
export const getTheme = (id) => THEMES.find((theme) => theme.id === id);
export const themeOfGroup = (groupId) => [...THEMES, SUMS].find((theme) => theme.all === groupId || theme.groups.some((g) => g.id === groupId));
export const itemsOfTheme = (themeId) => ITEMS.filter((item) => item.theme === themeId);

const ANSWERS = Array.from({ length: 101 }, (_, n) => {
  const { also, ...name } = numberName(n);
  return { id: `num-${n}`, name, also, theme: "contas" };
});
/** O que o microfone precisa saber distinguir: os itens do tema ou, nas contas, todo número de 0 a 100. */
export const spokenIn = (themeId) => (themeId === "contas" ? ANSWERS : itemsOfTheme(themeId));

/** Itens de um grupo; o grupo `all` do tema traz todos, sem repetir. */
export function itemsOfGroup(groupId) {
  const theme = themeOfGroup(groupId);
  if (theme === SUMS) return sumsOf(groupId);
  if (theme.all === groupId) return itemsOfTheme(theme.id);
  const items = ITEMS.filter((item) => item.group === groupId || item.alsoIn.includes(groupId));
  return groupId === "dezenas" ? items.sort((a, b) => a.id.slice(4) - b.id.slice(4)) : items;
}

/** Nos animais cada grupo tem o seu cenário; nos outros temas o cenário é do tema. */
export const habitatOf = (groupId) => {
  const theme = themeOfGroup(groupId);
  if (theme === SUMS) return "numeros";
  return theme.id === "animais" ? groupId : theme.id;
};
