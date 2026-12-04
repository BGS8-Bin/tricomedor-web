import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = { title: "Aviso de privacidad" };

export default function Aviso() {
  return (
    <main className="page">
      <h1>Aviso de privacidad</h1>
      <div className={p.prose}>
        <p className="note">
          Pendiente: el texto integral del aviso de privacidad (LFPDPPP) lo proporcionará TriComedor o su asesor
          legal. No se publicará el sitio sin este documento.
        </p>
        <p>
          Para dudas sobre el tratamiento de sus datos personales, comuníquese al {SITE.phone} o a {SITE.email}.
        </p>
      </div>
    </main>
  );
}
