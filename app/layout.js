import { Andika, Bagel_Fat_One } from "next/font/google";
import AppShell from "@/components/organisms/AppShell/AppShell";
import "./globals.css";
import "./habitats.css";

// Andika foi desenhada para quem está aprendendo a ler: "a" e "g" simples,
// letras parecidas (b/d, l/I) bem diferentes. O Next baixa e hospeda localmente.
const andika = Andika({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-andika" });
// Só para títulos: gordinha, como letra recortada em papel.
const title = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-title" });

export const metadata = {
  title: "Que som é esse?",
  description: "Jogo calmo para ver, ouvir e falar: animais, objetos, cores, números e países.",
  appleWebApp: { capable: true, title: "Que som?" },
  icons: { apple: "/icones/icone-192.png" },
};

export const viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: "cover", themeColor: "#fdeeb0" };

// Antes da primeira pintura: quem desligou as animações não vê nem a primeira.
// E a abertura do papagaio é ligada aqui: toda vez que o app abre do zero em "/", nunca ao voltar por dentro do jogo.
const motionScript = `try{var d=document.documentElement.dataset;if(JSON.parse(localStorage.getItem("que-bicho-e-esse")||"{}").animations===false)d.motion="off";else if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.opening="play"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${andika.variable} ${title.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
        <AppShell />
      </body>
    </html>
  );
}
