/** hex só é usado por scripts/gerar_cores_numeros.py, que desenha /fotos/cor-*.svg e toca /sons/cor-*.mp3. */
export const COLOR_GROUPS = [
  { id: "coresprincipais", name: ["Primeiras cores", "First colors"], cover: "cor-vermelho" },
  { id: "maiscores", name: ["Mais cores", "More colors"], cover: "cor-turquesa" },
];

const LIST = {
  coresprincipais: { vermelho: ["Vermelho", "Red"], azul: ["Azul", "Blue"], amarelo: ["Amarelo", "Yellow"], verde: ["Verde", "Green"], laranja: ["Laranja", "Orange"], roxo: ["Roxo", "Purple"], rosa: ["Rosa", "Pink"], marrom: ["Marrom", "Brown"], preto: ["Preto", "Black"], branco: ["Branco", "White"], cinza: ["Cinza", "Gray"] },
  maiscores: { azulclaro: ["Azul-claro", "Light blue"], azulescuro: ["Azul-escuro", "Dark blue"], verdeclaro: ["Verde-claro", "Light green"], verdeescuro: ["Verde-escuro", "Dark green"], turquesa: ["Turquesa", "Turquoise"], lilas: ["Lilás", "Lilac"], bege: ["Bege", "Beige"], vinho: ["Vinho", "Burgundy"], dourado: ["Dourado", "Gold"], prateado: ["Prateado", "Silver"] },
};

const ALSO = {
  azulclaro: { pt: ["azul"], en: ["blue"] }, azulescuro: { pt: ["azul"], en: ["blue"] }, verdeclaro: { pt: ["verde"], en: ["green"] }, verdeescuro: { pt: ["verde"], en: ["green"] },
  roxo: { pt: ["violeta"], en: ["violet"] }, lilas: { pt: ["roxo"], en: ["purple"] }, rosa: { pt: ["cor de rosa"], en: [] }, dourado: { pt: ["ouro"], en: ["golden"] }, prateado: { pt: ["prata"], en: [] }, cinza: { pt: [], en: ["grey"] }, turquesa: { pt: ["azul", "verde"], en: ["blue", "green"] }, vinho: { pt: [], en: ["wine", "red"] },
};

export const COLORS = Object.entries(LIST).flatMap(([group, colors]) => Object.entries(colors).map(([id, name]) => ({ id: `cor-${id}`, group, name, also: ALSO[id] })));
