import Link from "next/link";
import BrandMark from "@/components/atoms/BrandMark/BrandMark";
import Button from "@/components/atoms/Button/Button";
import Flag from "@/components/atoms/Flag/Flag";
import Icon from "@/components/atoms/Icon/Icon";
import { ThemeGrid } from "@/components/organisms/CategoryGrid/CategoryGrid";
import Lobby from "@/components/organisms/Lobby/Lobby";
import { TEXT, getLanguage } from "@/lib/i18n";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./page.module.css";

/** Início: a criança escolhe o tema. O jeito de brincar fica na tela seguinte, para haver uma escolha por vez. */
export default function ThemesPage({ params }) {
  const { idioma } = params;
  const t = TEXT[idioma];
  return (
    <Lobby
      habitat="todos"
      title={<><BrandMark /> {t.title}</>}
      links={(
        <>
          <Button href="/" variant="plain" className={styles.language}><Flag country={getLanguage(idioma).country} /> {t.changeLanguage}</Button>
          <Button href={`/${idioma}/album`} variant="plain"><Icon name="album" /> {SPEAK_TEXT[idioma].album}</Button>
          <Link href="/ajustes" className={styles.adult}>{t.adultArea}</Link>
        </>
      )}
    >
      <ThemeGrid languageId={idioma} />
    </Lobby>
  );
}
