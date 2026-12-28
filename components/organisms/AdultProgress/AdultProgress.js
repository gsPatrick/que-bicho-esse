"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import useProgress from "@/hooks/useProgress";
import { ITEMS } from "@/lib/items";
import { sumTitle } from "@/lib/sums";
import { GOAL_SIZES, statsFor } from "@/lib/rewards";
import styles from "./AdultProgress.module.css";

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className={styles.choice}>
      <legend>{legend}</legend>
      {options.map(([id, label]) => (
        <label key={id}>
          <input type="radio" name={name} checked={value === id} onChange={() => onChange(id)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Result({ correct, tries }) {
  return <td>{tries > 0 ? `${correct} de ${tries}` : ""}</td>;
}

/** Parte da área do adulto sobre o modo Falar: quem avalia, meta, tabela e apagar em dois passos. */
export default function AdultProgress() {
  const { progress, ready, choose, setGoal, reset } = useProgress();
  const [step, setStep] = useState("idle"); // idle | confirm | erased
  const cancel = useRef(null);

  useEffect(() => {
    if (step === "confirm") cancel.current?.querySelector("button")?.focus();
  }, [step]);

  const sums = [...new Set(["pt", "en"].flatMap((l) => Object.keys(progress.animals[l])))].filter((id) => id.startsWith("conta-")).map((id) => ({ id, name: { pt: sumTitle(id) } })).filter((sum) => sum.name.pt);
  const rows = [...ITEMS, ...sums]
    .map((a) => ({ id: a.id, name: a.name.pt, pt: statsFor(progress, "pt", a.id), en: statsFor(progress, "en", a.id) }))
    .filter((row) => row.pt.tries + row.en.tries > 0);
  const canReset = rows.length > 0 || progress.goalsReached > 0;

  const resetBlock = (
    <>
      {step !== "confirm" && <Button disabled={!canReset} onClick={() => setStep("confirm")}>Zerar progresso</Button>}
      {step === "confirm" && (
        <div role="group" aria-label="Confirmar" className={styles.confirm}>
          <p>Zerar todas as figurinhas, penas e tentativas? Não dá para desfazer.</p>
          <div ref={cancel} className={styles.actions}>
            <Button onClick={() => setStep("idle")}>Cancelar</Button>
            <Button variant="primary" onClick={() => { reset(); setStep("erased"); }}>Sim, zerar</Button>
          </div>
        </div>
      )}
      <p role="status" className={styles.note}>{step === "erased" && !canReset && "Progresso zerado."}</p>
    </>
  );

  return (
    <section className={styles.block} aria-busy={!ready}>
      <h2>Modo Falar</h2>
      {resetBlock}
      <Choice legend="Quem avalia" name="juiz" value={ready && progress.judge} onChange={(judge) => choose({ judge })} options={[["jogo", "O jogo"], ["adulto", "O adulto"]]} />
      {progress.judge === "jogo" && (
        <>
          <p className={styles.note}>O jogo escuta pelo microfone, dentro deste aparelho. A voz não é gravada nem enviada. Ele pode se enganar: quando a criança acertar e o jogo não perceber, toque em “Adulto”, perto do Próximo, para contar como certo.</p>
          <Choice legend="Exigência" name="exigencia" value={ready && progress.strictness} onChange={(strictness) => choose({ strictness })} options={[["muitofacil", "Muito fácil"], ["facil", "Fácil"], ["media", "Média"], ["alta", "Alta"]]} />
        </>
      )}
      <Choice legend="Acertos para ganhar uma pena" name="meta" value={ready && progress.goal} onChange={setGoal} options={GOAL_SIZES.map((size) => [size, size])} />

      <h3>Progresso</h3>
      {rows.length > 0 ? (
        <table className={styles.table}>
          <caption>“2 de 3”: acertou 2 vezes em 3 tentativas.</caption>
          <thead><tr><th scope="col">Nome</th><th scope="col">Português</th><th scope="col">Inglês</th></tr></thead>
          <tbody>
            {rows.map((row) => <tr key={row.id}><th scope="row">{row.name}</th><Result {...row.pt} /><Result {...row.en} /></tr>)}
          </tbody>
        </table>
      ) : <p className={styles.note}>Nenhuma tentativa ainda.</p>}

    </section>
  );
}
