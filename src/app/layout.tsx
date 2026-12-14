import type { Metadata, Viewport } from "next";
import { Public_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/layout/Motion";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { FaqChat } from "@/components/faq/FaqChat";
import { PREVIEW } from "@/lib/site";
import "./globals.scss";

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "TriComedor | Servicio de comedor industrial en Torreón y La Laguna",
    template: "%s | TriComedor",
  },
  description:
    "Servicio de comedor industrial, cafeterías y alimentación para empresas e instituciones en Torreón y el área metropolitana de La Laguna.",
  // Vista previa: no indexar hasta la aprobación y la migración del dominio.
  robots: PREVIEW ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={sans.variable}>
      <body>
        <Header />
        {children}
        <Footer />
        <FaqChat />
        <CookieConsent />
        <Motion />
      </body>
    </html>
  );
}
