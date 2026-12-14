export type Photo = { src: string; alt: string; cap: string; pos?: string };

/** Fotos propias de TriComedor. Agregar aquí las que envíe el cliente (en /public/media). */
export const GALLERY: Photo[] = [
  { src: "/media/chilaquiles.jpg", alt: "Chilaquiles con queso en charola de la línea de servicio", cap: "Desayuno" },
  { src: "/media/calabacitas.jpg", alt: "Calabacitas gratinadas con jalapeño", cap: "Guarnición" },
  { src: "/media/fruta.jpg", alt: "Charola de fruta picada", cap: "Fruta del día" },
  { src: "/media/aguas.jpg", alt: "Dispensador de aguas frescas", cap: "Aguas frescas", pos: "60% 60%" },
  {
    src: "/media/cocinera.jpg",
    alt: "Cocinera de TriComedor con cofia y cubrebocas en la línea de servicio",
    cap: "Línea de servicio",
    pos: "30% 40%",
  },
];
