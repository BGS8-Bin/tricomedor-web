import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery/Gallery";
import { GALLERY } from "@/content/gallery";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = {
  title: "Galería",
  description: "Fotos de la operación de TriComedor: comedores industriales, línea de servicio y alimentos.",
};

export default function Galeria() {
  return (
    <main className="page">
      <h1>Galería</h1>
      <p className={`lead ${p.intro}`}>
        Desde la operación diaria de comedores industriales hasta eventos empresariales de gran escala.
      </p>
      <Gallery photos={GALLERY} />
      <p className={p.statement} style={{ marginTop: 40 }}>
        Grandes operaciones. Grandes responsabilidades.
      </p>
      <Link className="btn btn-p" href="/contacto/">
        Solicitar propuesta
      </Link>
    </main>
  );
}
