import Link from "next/link";
import BrandMark from "@/components/atoms/BrandMark/BrandMark";
import Button from "@/components/atoms/Button/Button";
import Flag from "@/components/atoms/Flag/Flag";
import Icon from "@/components/atoms/Icon/Icon";
import Habitat from "@/components/molecules/Habitat/Habitat";
import ModePicker from "@/components/molecules/ModePicker/ModePicker";
import CategoryGrid from "@/components/organisms/CategoryGrid/CategoryGrid";
import { TEXT, getLanguage } from "@/lib/i18n";
import { SPEAK_TEXT } from "@/lib/speakText";
import styles from "./page.module.css";

export default function GroupsPage({ params }) {
  const t = TEXT[params.idioma];
  return (
    <main className={styles.page} data-habitat="todos">
      <div className={styles.backdrop}><Habitat id="todos" groundClass={styles.ground} /></div>
      <header className={styles.header}>
        <h1 className={styles.title}><BrandMark /> {t.title}</h1>
        <div className={styles.links}>
          <Button href="/" variant="plain" className={styles.language}><Flag country={getLanguage(params.idioma).country} /> {t.changeLanguage}</Button>
          <Link href="/ajustes" className={styles.adult}>{t.adultArea}</Link>
        </div>
      </header>
      <div className={styles.modes}>
        <ModePicker languageId={params.idioma} />
        <Button href={`/${params.idioma}/album`} variant="sunny" className={styles.album}><Icon name="album" /> {SPEAK_TEXT[params.idioma].album}</Button>
      </div>
      <CategoryGrid languageId={params.idioma} />
    </main>
  );
}
