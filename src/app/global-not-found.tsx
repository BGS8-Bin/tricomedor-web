import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.scss";

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Página no encontrada · Page not found | TriComedor",
  robots: { index: false, follow: false },
};

/** 404 para cualquier ruta inexistente, en ambos idiomas (el sitio tiene dos layouts raíz). */
export default function GlobalNotFound() {
  return (
    <html lang="es-MX" className={sans.variable}>
      <body>
        <main className="page">
          <h1>Página no encontrada</h1>
          <p className="lead" style={{ marginBottom: 24 }}>
            La dirección no existe o cambió.
          </p>
          <a className="btn btn-p" href={`${base}/`}>
            Ir al inicio
          </a>
          <p lang="en" style={{ marginTop: 48 }}>
            Page not found. <a href={`${base}/en/`}>Go to the English home page</a>.
          </p>
        </main>
      </body>
    </html>
  );
}
