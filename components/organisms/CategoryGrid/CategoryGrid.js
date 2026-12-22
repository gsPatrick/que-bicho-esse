import CategoryCard from "@/components/molecules/CategoryCard/CategoryCard";
import { CATEGORIES } from "@/lib/animals";
import { TEXT } from "@/lib/i18n";
import styles from "./CategoryGrid.module.css";

const coversOf = (ids) => CATEGORIES.filter((c) => ids.includes(c.id)).map((c) => c.cover);

export default function CategoryGrid({ languageId }) {
  const t = TEXT[languageId];
  return (
    <nav aria-label={t.groupsLabel} className={styles.grid}>
      {CATEGORIES.map((c, i) => <CategoryCard key={c.id} id={c.id} order={i} href={`/${languageId}/jogar/${c.id}`} name={c.name[languageId]} covers={[c.cover]} />)}
      <CategoryCard id="todos" order={CATEGORIES.length} href={`/${languageId}/jogar/todos`} name={t.allAnimals} covers={coversOf(["fazenda", "selva", "aves", "mar"])} />
    </nav>
  );
}
