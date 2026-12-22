import Feather from "@/components/atoms/Feather/Feather";
import styles from "./GoalFeathers.module.css";

/** Meta pequena e sempre à vista: cada acerto enche uma pena. */
export default function GoalFeathers({ filled, goal, color, label }) {
  return (
    <div role="img" aria-label={label} className={styles.goal}>
      {Array.from({ length: goal }, (_, i) => (
        <span key={i} className={styles.slot}><Feather color={i < filled ? color : undefined} /></span>
      ))}
    </div>
  );
}
