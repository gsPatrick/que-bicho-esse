import Habitat from "@/components/molecules/Habitat/Habitat";
import Welcome from "@/components/organisms/Welcome/Welcome";
import { TEXT } from "@/lib/i18n";
import styles from "./page.module.css";

export const metadata = { title: `${TEXT.pt.title} | ${TEXT.en.title}` };

/** Primeira tela, sempre: a criança escolhe a língua pela bandeira. */
export default function LanguagePage() {
  return (
    <main className={styles.page} data-habitat="todos">
      <Habitat id="todos" groundClass={styles.ground} />
      <Welcome />
    </main>
  );
}
