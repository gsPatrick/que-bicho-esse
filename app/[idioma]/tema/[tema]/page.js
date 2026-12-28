import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import ModePicker from "@/components/molecules/ModePicker/ModePicker";
import { GroupGrid, SumsGrid } from "@/components/organisms/CategoryGrid/CategoryGrid";
import Lobby from "@/components/organisms/Lobby/Lobby";
import { TEXT } from "@/lib/i18n";
import styles from "./page.module.css";
import { SUMS, THEMES, getTheme, habitatOf } from "@/lib/items";

export const dynamicParams = false;

export function generateStaticParams() {
  return THEMES.map((theme) => ({ tema: theme.id }));
}

export function generateMetadata({ params }) {
  return { title: `${getTheme(params.tema).name[params.idioma]} | ${TEXT[params.idioma].title}` };
}

export default function ThemePage({ params }) {
  const { idioma, tema } = params;
  const theme = getTheme(tema);
  return (
    <Lobby
      habitat={habitatOf(theme.all)}
      title={theme.name[idioma]}
      links={<Button href={`/${idioma}`} variant="plain"><Icon name="back" /> {TEXT[idioma].themes}</Button>}
      tools={<ModePicker languageId={idioma} />}
    >
      <GroupGrid languageId={idioma} themeId={tema} />
      {tema === "numeros" && <><h2 className={styles.heading}>{SUMS.name[idioma]}</h2><SumsGrid languageId={idioma} /></>}
    </Lobby>
  );
}
