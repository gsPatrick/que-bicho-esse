import Icon from "@/components/atoms/Icon/Icon";
import styles from "./Sticker.module.css";

/** Figurinha ganha. Tocar nela toca (ou para) o som do animal. */
export function Sticker({ animal, languageId, label, playing, onToggle }) {
  return (
    <button type="button" className={styles.sticker} aria-label={label} aria-pressed={playing} onClick={onToggle}>
      <span className={styles.paper}>
        <img src={animal.photo} alt="" loading="lazy" className={styles.photo} />
        {playing && <span className={styles.playing}><Icon name="sound" /></span>}
      </span>
      <span className={styles.name}>{animal.name[languageId]}</span>
    </button>
  );
}

/** Lugar guardado, sem texto e sem cobrança. */
export function StickerPlace() {
  return <span className={styles.place} />;
}
