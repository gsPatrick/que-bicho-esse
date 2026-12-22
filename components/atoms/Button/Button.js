import Link from "next/link";
import styles from "./Button.module.css";

/** Botão de papel grosso: a face afunda de verdade quando é tocada. `rippling` liga as ondas de som. */
export default function Button({ href, variant = "soft", rippling = false, className = "", children, ...rest }) {
  const props = {
    className: `${styles.button} ${styles[variant]} ${rippling ? styles.rippling : ""} ${className}`,
    children: <span className={styles.face}>{children}</span>,
    ...rest,
  };
  return href ? <Link href={href} {...props} /> : <button type="button" {...props} />;
}
