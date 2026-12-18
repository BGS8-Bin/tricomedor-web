import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";

export type Photo = { src: string; alt: string; cap: string; pos?: string };

/** Fotos propias de TriComedor (en /public/media). Textos por idioma en i18n: gallery.photos, mismo orden. */
const FILES: { src: string; pos?: string }[] = [
  { src: "/media/chilaquiles.jpg" },
  { src: "/media/calabacitas.jpg" },
  { src: "/media/fruta.jpg" },
  { src: "/media/aguas.jpg", pos: "60% 60%" },
  { src: "/media/cocinera.jpg", pos: "30% 40%" },
];

export const gallery = (lang: Lang): Photo[] =>
  FILES.map((f, i) => ({ ...f, ...dict(lang).gallery.photos[i] }));
