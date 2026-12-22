import LanguageScope from "@/components/organisms/LanguageScope/LanguageScope";
import { LANGUAGES, TEXT, getLanguage } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map((l) => ({ idioma: l.id }));
}

export function generateMetadata({ params }) {
  const { title, description } = TEXT[params.idioma];
  return { title, description };
}

export default function LanguageLayout({ children, params }) {
  return <LanguageScope language={getLanguage(params.idioma)}>{children}</LanguageScope>;
}
