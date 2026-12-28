import Button from "@/components/atoms/Button/Button";
import Icon from "@/components/atoms/Icon/Icon";
import { LevelGrid } from "@/components/organisms/CategoryGrid/CategoryGrid";
import Lobby from "@/components/organisms/Lobby/Lobby";
import { TEXT } from "@/lib/i18n";
import { SUMS } from "@/lib/items";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return SUMS.operations.map((o) => ({ conta: o.id }));
}

const operationOf = (params) => SUMS.operations.find((o) => o.id === params.conta);

export function generateMetadata({ params }) {
  return { title: `${operationOf(params).name[params.idioma]} | ${TEXT[params.idioma].title}` };
}

/** Antes de entrar na conta, a pessoa adulta decide o nível. */
export default function LevelPage({ params }) {
  const { idioma, conta } = params;
  const t = TEXT[idioma];
  return (
    <Lobby
      habitat="numeros"
      title={operationOf(params).name[idioma]}
      links={<Button href={`/${idioma}/tema/numeros`} variant="plain"><Icon name="back" /> {t.back}</Button>}
    >
      <p className={styles.lead}>{t.levelQuestion}</p>
      <LevelGrid languageId={idioma} operationId={conta} />
    </Lobby>
  );
}
