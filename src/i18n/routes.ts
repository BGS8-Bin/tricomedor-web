export type Lang = "es" | "en";

/** Rutas por idioma. Español en la raíz; inglés bajo /en/. */
export const ROUTES = {
  home: { es: "/", en: "/en/" },
  services: { es: "/servicios/", en: "/en/services/" },
  gallery: { es: "/galeria/", en: "/en/gallery/" },
  faq: { es: "/preguntas-frecuentes/", en: "/en/faq/" },
  jobs: { es: "/vacantes/", en: "/en/careers/" },
  contact: { es: "/contacto/", en: "/en/contact/" },
  privacy: { es: "/aviso-de-privacidad/", en: "/en/privacy/" },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const path = (lang: Lang, key: RouteKey) => ROUTES[key][lang];

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "es");

/** Misma página en el otro idioma (o el inicio si no hay equivalente). */
export function counterpart(pathname: string): { lang: Lang; href: string } {
  const cur = langOf(pathname);
  const other: Lang = cur === "es" ? "en" : "es";
  const p = withSlash(pathname);
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k][cur] === p) ?? "home";
  return { lang: other, href: ROUTES[key][other] };
}

/** Enlaces alternos de idioma (hreflang) con el basePath de la vista previa. */
export const alternates = (key: RouteKey) => {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return { languages: { "es-MX": base + ROUTES[key].es, en: base + ROUTES[key].en } };
};
