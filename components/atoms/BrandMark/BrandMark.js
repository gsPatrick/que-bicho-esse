import Parrot from "@/components/atoms/Parrot/Parrot";
import styles from "./BrandMark.module.css";

/** Marca: o papagaio, que ouve e repete. Mesmo desenho de app/icon.svg. */
export default function BrandMark() {
  return <span className={styles.mark}><Parrot crop="head" /></span>;
}
