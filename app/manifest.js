export default function manifest() {
  return {
    id: "/",
    name: "Que som é esse?",
    short_name: "Que som?",
    description: "Jogo para ver, ouvir e falar: animais, objetos, cores, números e países.",
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "fullscreen",
    display_override: ["fullscreen", "standalone"],
    orientation: "any",
    background_color: "#fdeeb0",
    theme_color: "#fdeeb0",
    categories: ["education", "kids"],
    icons: [
      { src: "/icones/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icones/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icones/icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
