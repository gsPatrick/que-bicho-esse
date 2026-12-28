export const NUMBER_GROUPS = [
  { id: "de0a10", name: ["0 a 10", "0 to 10"], cover: "num-3" },
  { id: "de11a20", name: ["11 a 20", "11 to 20"], cover: "num-12" },
  { id: "de21a30", name: ["21 a 30", "21 to 30"], cover: "num-25" },
  { id: "dezenas", name: ["De 10 em 10", "Count by tens"], cover: "num-100" },
];

const PT = "Zero Um Dois Três Quatro Cinco Seis Sete Oito Nove Dez Onze Doze Treze Quatorze Quinze Dezesseis Dezessete Dezoito Dezenove".split(" ");
const EN = "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen".split(" ");
const TENS = { pt: ["", "Dez", "Vinte", "Trinta", "Quarenta", "Cinquenta", "Sessenta", "Setenta", "Oitenta", "Noventa", "Cem"], en: ["", "Ten", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety", "One hundred"] };

function nameOf(n) {
  if (n < 20) return [PT[n], EN[n]];
  const [ten, unit] = [Math.floor(n / 10), n % 10];
  return unit ? [`${TENS.pt[ten]} e ${PT[unit].toLowerCase()}`, `${TENS.en[ten]}-${EN[unit].toLowerCase()}`] : [TENS.pt[ten], TENS.en[ten]];
}

// Mesmo som, outra escrita: é assim que o reconhecedor às vezes devolve.
const ALSO = {
  14: { pt: ["catorze"], en: [] }, 100: { pt: ["sem"], en: ["hundred", "a hundred"] },
  1: { pt: [], en: ["won"] }, 2: { pt: [], en: ["to", "too"] }, 4: { pt: [], en: ["for"] }, 8: { pt: [], en: ["ate"] },
};

/** Nome de 0 a 100 nas duas línguas, e as outras escritas aceitas. */
export function numberName(n) {
  const [pt, en] = nameOf(n);
  // "vinte e um" dito depressa vira "vinte um"
  const quick = n > 20 && n % 10 ? { pt: [pt.replace(" e ", " ")], en: [] } : undefined;
  return { pt, en, also: ALSO[n] || quick };
}

const groupOf = (n) => (n <= 10 ? "de0a10" : n <= 20 ? "de11a20" : n <= 30 ? "de21a30" : "dezenas");

/** 0 a 30 e depois de 10 em 10. Em "De 10 em 10" entram também 10, 20 e 30. */
export const NUMBERS = [...Array(31).keys(), 40, 50, 60, 70, 80, 90, 100].map((n) => ({
  id: `num-${n}`, group: groupOf(n), alsoIn: [10, 20, 30].includes(n) ? ["dezenas"] : [], name: nameOf(n), also: numberName(n).also, silent: n === 0,
}));
