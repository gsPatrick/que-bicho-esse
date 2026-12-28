import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import { THEMES, itemsOfTheme } from "@/lib/items";
import animalPhotos from "@/lib/credits.json";
import animalSounds from "@/lib/data/animal-sounds.json";
import countries from "@/lib/data/countries.json";
import objects from "@/lib/data/objects.json";
import styles from "./page.module.css";

export const metadata = { title: "Créditos | Que som é esse?" };

// cores e números foram desenhados e tocados para o jogo: não têm crédito de terceiros
const credits = { ...animalPhotos };
Object.entries(animalSounds).forEach(([id, sound]) => { credits[id] = { ...credits[id], sound }; });
[...objects.items, ...countries.items].forEach(({ id, photo, sound }) => { credits[id] = { photo, sound }; });

function Credit({ label, item }) {
  return <p>{label}: <a href={item.url} rel="noreferrer">{item.by}</a> ({item.lic})</p>;
}

export default function CreditsPage() {
  return (
    <main className={styles.page}>
      <Button href="/ajustes" variant="plain"><Icon name="back" /> Voltar</Button>
      <h1>Créditos</h1>
      <p>Fotos recortadas e redimensionadas; sons cortados e com volume ajustado. Alguns arquivos só permitem uso não comercial (NC).</p>
      <p>Os números usam a fonte Andika, da SIL International (licença OFL).</p>
      {THEMES.map((theme) => {
        const items = itemsOfTheme(theme.id).filter((item) => credits[item.id]);
        return items.length > 0 && (
          <section key={theme.id}>
            <h2>{theme.name.pt}</h2>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <h3>{item.name.pt}</h3>
                  {credits[item.id].photo && <Credit label="Imagem" item={credits[item.id].photo} />}
                  {item.sound && credits[item.id].sound && <Credit label="Som" item={credits[item.id].sound} />}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
