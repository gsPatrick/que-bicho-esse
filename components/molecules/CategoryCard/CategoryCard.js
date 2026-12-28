import Link from "next/link";
import { Landmark } from "@/components/molecules/Habitat/Habitat";
import styles from "./CategoryCard.module.css";

/** A foto fica guardada em um bolso de papel com a cor e a figura do lugar. `everything`: o cartão de "todos". */
export default function CategoryCard({ habitat, href, name, covers, order, everything = false }) {
  return (
    <Link href={href} className={`${styles.card} ${everything ? styles.everything : ""}`} data-habitat={habitat} style={{ "--order": order }}>
      <span className={styles.face}>
        <span className={styles.photos} data-many={covers.length > 1 || undefined}>
          {covers.map((item) => <img key={item.id} src={item.photo} alt="" className={item.whole ? styles.whole : undefined} />)}
        </span>
        <span className={styles.pocket}>{!covers.some((item) => item.whole) && <Landmark id={habitat} className={styles.landmark} />}{name}</span>
      </span>
    </Link>
  );
}
