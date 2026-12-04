import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = { title: "Aviso de privacidad" };

// TODO(producción): insertar el texto integral del aviso (LFPDPPP) que entregue TriComedor o su asesor legal.
export default function Aviso() {
  return (
    <main className="page">
      <h1>Aviso de privacidad</h1>
      <div className={p.prose}>
        <p>
          Para dudas sobre el tratamiento de sus datos personales, comuníquese al {SITE.phone} o a {SITE.email}.
        </p>
      </div>
    </main>
  );
}
