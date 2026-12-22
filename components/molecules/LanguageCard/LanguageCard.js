import Link from "next/link";
import Flag from "@/components/atoms/Flag/Flag";
import styles from "./LanguageCard.module.css";

const STRIPS = 12;

/** A bandeira é cortada em tiras que sobem e descem em sequência: vira pano ao vento quando é tocada. */
function Cloth({ country }) {
  return (
    <span className={`${styles.cloth} ${styles[country]}`}>
      {Array.from({ length: STRIPS }, (_, i) => (
        <span key={i} className={styles.strip} style={{ "--i": i }}><span><Flag country={country} /></span></span>
      ))}
    </span>
  );
}

export default function LanguageCard({ language, onClick }) {
  return (
    <Link href={`/${language.id}`} lang={language.code} className={styles.card} onClick={onClick}>
      <span className={styles.face}>
        <span className={styles.pole}><Cloth country={language.country} /></span>
        <span className={styles.label}>{language.label}</span>
      </span>
    </Link>
  );
}
