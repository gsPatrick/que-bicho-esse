import Habitat from "@/components/molecules/Habitat/Habitat";
import styles from "./Lobby.module.css";

/** Tela de escolher: título e atalhos em cima, cartões embaixo, cenário parado atrás. */
export default function Lobby({ habitat, title, links, tools, children }) {
  return (
    <main className={styles.page} data-habitat={habitat}>
      <div className={styles.backdrop}><Habitat id={habitat} groundClass={styles.ground} /></div>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.links}>{links}</div>
      </header>
      {tools && <div className={styles.modes}>{tools}</div>}
      {children}
    </main>
  );
}
