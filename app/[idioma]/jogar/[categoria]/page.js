import AnimalGame from "@/components/organisms/AnimalGame/AnimalGame";
import { CATEGORIES } from "@/lib/animals";
import { TEXT } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...CATEGORIES.map((c) => ({ categoria: c.id })), { categoria: "todos" }];
}

export function generateMetadata({ params }) {
  const t = TEXT[params.idioma];
  const category = CATEGORIES.find((c) => c.id === params.categoria);
  return { title: `${category ? category.name[params.idioma] : t.allAnimals} | ${t.title}` };
}

export default function PlayPage({ params }) {
  return <AnimalGame categoryId={params.categoria} languageId={params.idioma} />;
}
