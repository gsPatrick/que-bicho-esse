import styles from "./NameReveal.module.css";

/** "Beija-flor" vira ["Beija-", "flor"]: a linha só pode quebrar entre esses pedaços. */
const wordPieces = (name) => name.split(" ").map((word) => word.match(/[^-]+-?/g) || [word]);

function Letters({ name }) {
  let order = 0;
  return wordPieces(name).map((pieces, w) => (
    <span key={w}>
      {w > 0 && " "}
      {pieces.map((piece, p) => (
        <span key={p} className={styles.word}>
          {[...piece].map((letter, l) => <span key={l} className={styles.letter} style={{ "--order": order++ }}>{letter}</span>)}
        </span>
      ))}
    </span>
  ));
}

/**
 * Mesmo espaço antes e depois: nada pula na tela quando o nome aparece.
 * As letras chegam uma a uma, da esquerda para a direita; o leitor de tela recebe o nome inteiro.
 * `support` é a tradução em português, só no modo inglês e se a pessoa adulta ligar.
 */
export default function NameReveal({ question, name, support, revealed, uppercase }) {
  const longestWord = Math.max(...name.split(/[\s-]/).map((word) => word.length));
  return (
    <div className={styles.slot} aria-live="polite">
      <div className={styles.main}>
        {revealed ? (
          <p className={`${styles.name} ${uppercase ? styles.upper : ""}`} style={{ "--letters": longestWord }}>
            <span className="only-reader">{name}</span>
            <span aria-hidden="true"><Letters name={name} /></span>
          </p>
        ) : <p className={styles.question}>{question}</p>}
      </div>
      {support && <p lang="pt-BR" className={styles.support}>{revealed && support}</p>}
    </div>
  );
}
