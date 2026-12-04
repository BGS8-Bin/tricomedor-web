import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { Chevron } from "@/components/ui/Icons";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = {
  title: "Servicios de comedor industrial y cafeterías",
  description:
    "Comedor industrial, cafeterías, servicio ejecutivo, box lunch y coffee break, nutrición y equipamiento para empresas en Torreón y La Laguna.",
};

export default function Servicios() {
  return (
    <main className="page">
      <h1>Servicios</h1>
      <p className={`lead ${p.intro}`}>Alimentación para empresas e instituciones en Torreón y La Laguna.</p>
      <div className={p.rows}>
        {SERVICES.map((sv) => (
          <details key={sv.title} className={`${p.row} ${p.wide} rv`} data-io>
            <summary>
              <b>{sv.title}</b>
              <span>{sv.short}</span>
              <Chevron className={p.chev} />
            </summary>
            <p className={p.body}>{sv.detail}</p>
          </details>
        ))}
      </div>
      <Link className="btn btn-p" href="/contacto/">
        Solicitar propuesta
      </Link>
    </main>
  );
}
