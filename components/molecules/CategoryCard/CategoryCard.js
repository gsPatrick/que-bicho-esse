import Link from "next/link";
import { Landmark } from "@/components/molecules/Habitat/Habitat";
import styles from "./CategoryCard.module.css";

/** A foto fica guardada em um bolso de papel com a cor e a figura do lugar. */
export default function CategoryCard({ id, href, name, covers, order }) {
  return (
    <Link href={href} className={styles.card} data-habitat={id} style={{ "--order": order }}>
      <span className={styles.face}>
        <span className={styles.photos} data-many={covers.length > 1 || undefined}>
          {covers.map((cover) => <img key={cover} src={`/fotos/${cover}.webp`} alt="" />)}
        </span>
        <span className={styles.pocket}><Landmark id={id} className={styles.landmark} />{name}</span>
      </span>
    </Link>
  );
}
