import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPreview } from "@/components/ui/MapPreview";
import { SITE } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = {
  title: "Cotizar servicio de comedor industrial en Torreón",
  description: "Solicite una propuesta de servicio de comedor industrial o cafetería para su empresa en La Laguna.",
};

export default function Contacto() {
  return (
    <main className="page">
      <h1>Solicitar propuesta</h1>
      <p className={p.statement}>Su empresa merece un servicio de alimentación a la altura de sus operaciones.</p>
      <p className={`lead ${p.intro}`}>
        Cuéntenos de su operación. Respondemos de lunes a viernes, de 9:00 a 18:00.
      </p>
      <ContactForm />
      <dl className={p.facts}>
        <div>
          <dt>Teléfono</dt>
          <dd>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </dd>
        </div>
        <div>
          <dt>Correo</dt>
          <dd>{SITE.email}</dd>
        </div>
        <div>
          <dt>Oficinas</dt>
          <dd>
            {SITE.address.street}, {SITE.address.area}
          </dd>
        </div>
      </dl>
      <MapPreview />
      <a className={`btn btn-o ${p.mapLink}`} href={SITE.mapsUrl} target="_blank" rel="noopener">
        Cómo llegar
      </a>
    </main>
  );
}
