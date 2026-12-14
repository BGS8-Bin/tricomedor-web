/** Prefija rutas de /public con el basePath (GitHub Pages sirve bajo /<repo>). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** true mientras el sitio sea una vista previa: formularios sin envío y sin indexación. */
export const PREVIEW = true;

export const SITE = {
  name: "TriComedor",
  phone: "871 793 3174",
  phoneHref: "tel:+528717933174",
  email: "contacto@tricomedor.com",
  hours: "Lunes a viernes, de 9:00 a 18:00",
  address: {
    street: "Blvd. Independencia 3699, local 21A",
    area: "Col. El Fresno, Torreón, Coah. 27018",
    oneLine: "Blvd. Independencia 3699, local 21A, Col. El Fresno, Torreón, Coah.",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Blvd.%20Independencia%203699%2C%20local%2021A%2C%20Col.%20El%20Fresno%2C%20Torre%C3%B3n%2C%20Coah.%2027018",
} as const;

export const NAV = [
  { href: "/servicios/", label: "Servicios" },
  { href: "/galeria/", label: "Galería" },
  { href: "/preguntas-frecuentes/", label: "Preguntas frecuentes" },
  { href: "/vacantes/", label: "Vacantes" },
  { href: "/contacto/", label: "Contacto" },
] as const;
