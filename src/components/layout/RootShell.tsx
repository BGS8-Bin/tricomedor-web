import type { Metadata, Viewport } from "next";
import { Public_Sans } from "next/font/google";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Motion } from "./Motion";
import { CookieConsent } from "./CookieConsent";
import { FaqChat } from "@/components/faq/FaqChat";
import { PREVIEW } from "@/lib/site";
import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";
import "@/app/globals.scss";

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

/** Metadatos base por idioma. */
export const rootMeta = (lang: Lang): Metadata => {
  const t = dict(lang).meta;
  return {
    title: { default: t.title, template: "%s | TriComedor" },
    description: t.description,
    // Vista previa: no indexar hasta la aprobación y la migración del dominio.
    robots: PREVIEW ? { index: false, follow: false } : undefined,
  };
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

/** Estructura común de ambos layouts raíz (español en /, inglés en /en/). */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={dict(lang).htmlLang} className={sans.variable}>
      <body>
        <Header />
        {children}
        <Footer lang={lang} />
        <FaqChat />
        <CookieConsent />
        <Motion />
      </body>
    </html>
  );
}
