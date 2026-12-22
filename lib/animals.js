/** ["Português", "English"] vira { pt, en }: use name[idioma]. */
const both = ([pt, en]) => ({ pt, en });

export const CATEGORIES = [
  { id: "fazenda", name: both(["Casa e fazenda", "Home and farm"]), cover: "vaca" },
  { id: "selva", name: both(["Selva e savana", "Jungle and savanna"]), cover: "leao" },
  { id: "floresta", name: both(["Floresta", "Forest"]), cover: "raposa" },
  { id: "aves", name: both(["Aves", "Birds"]), cover: "arara" },
  { id: "mar", name: both(["Mar", "Sea"]), cover: "orca" },
  { id: "repteis", name: both(["Sapos e répteis", "Frogs and reptiles"]), cover: "perereca" },
  { id: "insetos", name: both(["Insetos", "Insects"]), cover: "abelha" },
];

// id: ["Português", "English"]. O id é o nome do arquivo em /fotos e /sons.
const LIST = {
  fazenda: { cachorro: ["Cachorro", "Dog"], gato: ["Gato", "Cat"], vaca: ["Vaca", "Cow"], cavalo: ["Cavalo", "Horse"], porco: ["Porco", "Pig"], ovelha: ["Ovelha", "Sheep"], cabra: ["Cabra", "Goat"], burro: ["Burro", "Donkey"], galo: ["Galo", "Rooster"], galinha: ["Galinha", "Hen"], pato: ["Pato", "Duck"], peru: ["Peru", "Turkey"], ganso: ["Ganso", "Goose"], pintinho: ["Pintinho", "Chick"], porquinho: ["Porquinho-da-índia", "Guinea pig"], galinhadangola: ["Galinha-d'angola", "Guinea fowl"] },
  selva: { leao: ["Leão", "Lion"], tigre: ["Tigre", "Tiger"], elefante: ["Elefante", "Elephant"], onca: ["Onça", "Jaguar"], zebra: ["Zebra", "Zebra"], hipopotamo: ["Hipopótamo", "Hippopotamus"], gorila: ["Gorila", "Gorilla"], chimpanze: ["Chimpanzé", "Chimpanzee"], bugio: ["Bugio", "Howler monkey"], hiena: ["Hiena", "Hyena"], micoleao: ["Mico-leão-dourado", "Golden lion tamarin"], macacoprego: ["Macaco-prego", "Capuchin monkey"], gibao: ["Gibão", "Gibbon"], babuino: ["Babuíno", "Baboon"] },
  floresta: { lobo: ["Lobo", "Wolf"], urso: ["Urso", "Bear"], raposa: ["Raposa", "Fox"], veado: ["Cervo", "Deer"], esquilo: ["Esquilo", "Squirrel"], guaxinim: ["Guaxinim", "Raccoon"], bisao: ["Bisão", "Bison"], coala: ["Coala", "Koala"], morcego: ["Morcego", "Bat"], capivara: ["Capivara", "Capybara"] },
  aves: { coruja: ["Coruja", "Owl"], papagaio: ["Papagaio", "Parrot"], arara: ["Arara", "Macaw"], tucano: ["Tucano", "Toucan"], pombo: ["Pombo", "Pigeon"], corvo: ["Corvo", "Crow"], aguia: ["Águia", "Eagle"], pinguim: ["Pinguim", "Penguin"], flamingo: ["Flamingo", "Flamingo"], picapau: ["Pica-pau", "Woodpecker"], beijaflor: ["Beija-flor", "Hummingbird"], bemtevi: ["Bem-te-vi", "Great kiskadee"], sabia: ["Sabiá", "Thrush"], joaodebarro: ["João-de-barro", "Rufous hornero"], queroquero: ["Quero-quero", "Southern lapwing"], seriema: ["Seriema", "Seriema"], gaivota: ["Gaivota", "Seagull"], avestruz: ["Avestruz", "Ostrich"], cuco: ["Cuco", "Cuckoo"], periquito: ["Periquito", "Budgie"], calopsita: ["Calopsita", "Cockatiel"], canario: ["Canário", "Canary"], cardeal: ["Cardeal", "Red-crested cardinal"], gralhaazul: ["Gralha-azul", "Azure jay"], maritaca: ["Maritaca", "Parakeet"], saracura: ["Saracura", "Wood rail"], araponga: ["Araponga", "Bellbird"], andorinha: ["Andorinha", "Swallow"], gaviao: ["Gavião", "Hawk"], pardal: ["Pardal", "Sparrow"], cacatua: ["Cacatua", "Cockatoo"], kookaburra: ["Cucaburra", "Kookaburra"], curicaca: ["Curicaca", "Ibis"], cisne: ["Cisne", "Swan"], martimpescador: ["Martim-pescador", "Kingfisher"], ticotico: ["Tico-tico", "Rufous-collared sparrow"] },
  mar: { baleia: ["Baleia", "Whale"], golfinho: ["Golfinho", "Dolphin"], orca: ["Orca", "Orca"], foca: ["Foca", "Seal"], leaomarinho: ["Leão-marinho", "Sea lion"] },
  repteis: { sapo: ["Sapo", "Toad"], perereca: ["Perereca", "Tree frog"], jacare: ["Jacaré", "Alligator"], cascavel: ["Cobra", "Snake"], lagartixa: ["Lagartixa", "Gecko"], ratouro: ["Rã-touro", "Bullfrog"] },
  insetos: { abelha: ["Abelha", "Bee"], mosca: ["Mosca", "Fly"], mosquito: ["Mosquito", "Mosquito"], grilo: ["Grilo", "Cricket"], cigarra: ["Cigarra", "Cicada"] },
};

// Sem gravação confiável (peixes, tartarugas, borboletas...): têm foto e nome, e o botão de som fica desligado.
const QUIET = {
};

const build = (list, hasSound) => Object.entries(list).flatMap(([category, group]) =>
  Object.entries(group).map(([id, names]) => ({ id, name: both(names), category, photo: `/fotos/${id}.webp`, sound: hasSound ? `/sons/${id}.mp3` : null })),
);

export const ANIMALS = [...build(LIST, true), ...build(QUIET, false)];
