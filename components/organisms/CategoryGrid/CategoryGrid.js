import CategoryCard from "@/components/molecules/CategoryCard/CategoryCard";
import { THEME_TEXT, TEXT } from "@/lib/i18n";
import { SUMS, THEMES, getItem, getTheme, habitatOf, itemsOfGroup } from "@/lib/items";
import styles from "./CategoryGrid.module.css";

const pictures = (ids) => ids.map(getItem).filter(Boolean);

function Grid({ label, count, children }) {
  return <nav aria-label={label} className={styles.grid} data-count={count}>{children}</nav>;
}

/** Os temas: Animais, Objetos, Cores, Números e Países. */
export function ThemeGrid({ languageId }) {
  return (
    <Grid label={TEXT[languageId].themesLabel} count={THEMES.length}>
      {THEMES.map((theme, i) => <CategoryCard key={theme.id} habitat={habitatOf(theme.all)} order={i} href={`/${languageId}/tema/${theme.id}`} name={theme.name[languageId]} covers={pictures(theme.covers)} />)}
    </Grid>
  );
}

/** Os grupos de um tema e, por último, "todos". */
export function GroupGrid({ languageId, themeId }) {
  const theme = getTheme(themeId);
  return (
    <Grid label={TEXT[languageId].groupsLabel} count={theme.groups.length + 1}>
      {theme.groups.map((g, i) => <CategoryCard key={g.id} habitat={habitatOf(g.id)} order={i} href={`/${languageId}/jogar/${g.id}`} name={g.name[languageId]} covers={pictures([g.cover])} />)}
      <CategoryCard everything habitat={habitatOf(theme.all)} order={theme.groups.length} href={`/${languageId}/jogar/${theme.all}`} name={THEME_TEXT[languageId][themeId].all} covers={pictures(theme.covers)} />
    </Grid>
  );
}

/** Uma conta de exemplo; nas misturadas, uma de cada operação. */
const sample = (groupId) => {
  const [operationId, level] = groupId.split("-");
  if (operationId === "misturar") return SUMS.operations.filter((o) => o.id !== "misturar").flatMap((o) => sample(`${o.id}-${level}`));
  const sums = itemsOfGroup(groupId);
  return [sums[Math.floor(sums.length * 0.6)]];
};

/** As quatro contas e as misturadas, dentro do tema Números. */
export function SumsGrid({ languageId }) {
  return (
    <Grid label={SUMS.name[languageId]} count={SUMS.operations.length}>
      {SUMS.operations.map((o, i) => <CategoryCard key={o.id} everything={o.id === "misturar"} habitat="numeros" order={i} href={`/${languageId}/contas/${o.id}`} name={o.name[languageId]} covers={sample(`${o.id}-facil`)} />)}
    </Grid>
  );
}

/** Fácil, médio ou difícil: cada cartão mostra uma conta daquele nível. */
export function LevelGrid({ languageId, operationId }) {
  const levels = SUMS.groups.filter((g) => g.operation === operationId);
  return (
    <Grid label={TEXT[languageId].levels} count={levels.length}>
      {levels.map((g, i) => <CategoryCard key={g.id} habitat="numeros" order={i} href={`/${languageId}/jogar/${g.id}`} name={g.level[languageId]} covers={sample(g.id)} />)}
    </Grid>
  );
}
