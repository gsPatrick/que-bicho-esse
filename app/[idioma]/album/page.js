import StickerAlbum from "@/components/organisms/StickerAlbum/StickerAlbum";
import { TEXT } from "@/lib/i18n";
import { SPEAK_TEXT } from "@/lib/speakText";

export function generateMetadata({ params }) {
  return { title: `${SPEAK_TEXT[params.idioma].album} | ${TEXT[params.idioma].title}` };
}

export default function AlbumPage({ params }) {
  return <StickerAlbum languageId={params.idioma} />;
}
