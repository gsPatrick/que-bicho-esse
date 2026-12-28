export const LANGUAGES = [
  { id: "pt", code: "pt-BR", label: "Português", country: "br" },
  { id: "en", code: "en-US", label: "English", country: "us" },
];

export const getLanguage = (id) => LANGUAGES.find((l) => l.id === id);

/** Tudo que a criança vê ou ouve. A área do adulto e os créditos ficam só em português. */
export const TEXT = {
  pt: {
    title: "Que som é esse?",
    description: "Jogo calmo para ver, ouvir e falar: animais, objetos, cores, números e países.",
    greeting: "Olá! Vamos brincar?",
    changeLanguage: "Mudar língua",
    adultArea: "Área do adulto",
    themes: "Início",
    themesLabel: "Temas",
    levelQuestion: "Para o adulto: escolha o nível",
    levels: "Níveis",
    groups: "Grupos",
    groupsLabel: "Grupos",
    soundFailed: "O som não abriu. Toque de novo.",
    count: (position, total) => `${position} de ${total}`,
    showName: "Mostrar o nome",
    hearName: "Ouvir o nome",
    back: "Voltar",
    next: "Próximo",
    again: "Ver de novo",
    otherGroup: "Escolher outro grupo",
  },
  en: {
    title: "What sound is this?",
    description: "A calm game to see, hear and say: animals, objects, colors, numbers and countries.",
    greeting: "Hello! Let's play!",
    changeLanguage: "Change language",
    adultArea: "For grown-ups",
    themes: "Home",
    themesLabel: "Themes",
    levelQuestion: "For the grown-up: choose the level",
    levels: "Levels",
    groups: "Groups",
    groupsLabel: "Groups",
    soundFailed: "The sound did not play. Tap again.",
    count: (position, total) => `${position} of ${total}`,
    showName: "Show the name",
    hearName: "Hear the name",
    back: "Back",
    next: "Next",
    again: "See them again",
    otherGroup: "Choose another group",
  },
};

/**
 * O que muda de um tema para outro. sound e stop são o botão de ouvir;
 * place e stopPlace valem para o animal que não faz som: toca o lugar onde ele vive.
 */
export const THEME_TEXT = {
  pt: {
    animais: { question: "Que bicho é esse?", hidden: "Foto de um animal", all: "Todos os animais", finished: "Você viu todos os bichos!", empty: "Nenhum bicho neste grupo.", sound: "Ouvir o som", stop: "Parar o som", place: "Ouvir onde vive", stopPlace: "Parar o som" },
    objetos: { question: "O que é isso?", hidden: "Foto de um objeto", all: "Todos os objetos", finished: "Você viu todos os objetos!", empty: "Nenhum objeto neste grupo.", sound: "Ouvir o som", stop: "Parar o som" },
    cores: { question: "Que cor é essa?", hidden: "Mancha de tinta", all: "Todas as cores", finished: "Você viu todas as cores!", empty: "Nenhuma cor neste grupo.", sound: "Ouvir a música", stop: "Parar a música" },
    numeros: { question: "Que número é esse?", hidden: "Um número", all: "Todos os números", finished: "Você viu todos os números!", empty: "Nenhum número neste grupo.", sound: "Ouvir quantos", stop: "Parar o som" },
    contas: { question: "Quanto é?", hidden: "Uma conta", finished: "Você fez todas as contas!", empty: "Nenhuma conta aqui.", sound: "Ouvir a conta", stop: "Ouvir a conta", answer: "Mostrar a resposta", hearAnswer: "Ouvir a resposta", prompt: "Fale a resposta!" },
    paises: { question: "Que país é esse?", hidden: "Bandeira de um país", all: "Todos os países", finished: "Você viu todos os países!", empty: "Nenhum país neste grupo.", sound: "Ouvir o hino", stop: "Parar o hino" },
  },
  en: {
    animais: { question: "What animal is this?", hidden: "Photo of an animal", all: "All the animals", finished: "You saw all the animals!", empty: "No animals in this group.", sound: "Hear the sound", stop: "Stop the sound", place: "Hear its home", stopPlace: "Stop the sound" },
    objetos: { question: "What is this?", hidden: "Photo of an object", all: "All the objects", finished: "You saw all the objects!", empty: "No objects in this group.", sound: "Hear the sound", stop: "Stop the sound" },
    cores: { question: "What color is this?", hidden: "A splash of paint", all: "All the colors", finished: "You saw all the colors!", empty: "No colors in this group.", sound: "Hear the music", stop: "Stop the music" },
    numeros: { question: "What number is this?", hidden: "A number", all: "All the numbers", finished: "You saw all the numbers!", empty: "No numbers in this group.", sound: "Hear how many", stop: "Stop the sound" },
    contas: { question: "How much is it?", hidden: "A math problem", finished: "You did all the math!", empty: "No math here.", sound: "Hear the problem", stop: "Hear the problem", answer: "Show the answer", hearAnswer: "Hear the answer", prompt: "Say the answer!" },
    paises: { question: "What country is this?", hidden: "Flag of a country", all: "All the countries", finished: "You saw all the countries!", empty: "No countries in this group.", sound: "Hear the anthem", stop: "Stop the anthem" },
  },
};

/** O que o botão de ouvir diz para este item. */
export function soundLabel(item, languageId, playing) {
  const t = THEME_TEXT[languageId][item.theme];
  if (item.soundKind === "ambiente") return playing ? t.stopPlace : t.place;
  return playing ? t.stop : t.sound;
}
