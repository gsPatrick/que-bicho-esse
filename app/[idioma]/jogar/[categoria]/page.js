import AnimalGame from "@/components/organisms/AnimalGame/AnimalGame";
import { TEXT, THEME_TEXT } from "@/lib/i18n";
import { SUMS, THEMES, themeOfGroup } from "@/lib/items";

export const dynamicParams = false;

export function generateStaticParams() {
  return THEMES.flatMap((theme) => [...theme.groups.map((g) => g.id), theme.all]).concat(SUMS.groups.map((g) => g.id)).map((categoria) => ({ categoria }));
}

export function generateMetadata({ params }) {
  const t = TEXT[params.idioma];
  const theme = themeOfGroup(params.categoria);
  const group = theme.groups.find((g) => g.id === params.categoria);
  return { title: `${group ? group.name[params.idioma] : THEME_TEXT[params.idioma][theme.id].all} | ${t.title}` };
}

export default function PlayPage({ params }) {
  return <AnimalGame categoryId={params.categoria} languageId={params.idioma} />;
}
