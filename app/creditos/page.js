import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import { ANIMALS } from "@/lib/animals";
import credits from "@/lib/credits.json";
import styles from "./page.module.css";

export const metadata = { title: "Créditos | Que bicho é esse?" };

function Credit({ label, item }) {
  return <p>{label}: <a href={item.url} rel="noreferrer">{item.by}</a> ({item.lic})</p>;
}

export default function CreditsPage() {
  return (
    <main className={styles.page}>
      <Button href="/ajustes" variant="plain"><Icon name="back" /> Voltar</Button>
      <h1>Créditos</h1>
      <p>Fotos recortadas e redimensionadas; sons cortados e com volume ajustado. Alguns arquivos só permitem uso não comercial (NC).</p>
      <ul>
        {ANIMALS.map((a) => (
          <li key={a.id}>
            <h2>{a.name.pt}</h2>
            <Credit label="Foto" item={credits[a.id].photo} />
            {a.sound && <Credit label="Som" item={credits[a.id].sound} />}
          </li>
        ))}
      </ul>
    </main>
  );
}
