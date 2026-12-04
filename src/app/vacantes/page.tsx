import type { Metadata } from "next";
import { JobsSection } from "@/components/forms/JobsSection";

export const metadata: Metadata = {
  title: "Vacantes",
  description: "Trabaje con TriComedor: vacantes de cocina y servicio en comedores de La Laguna.",
};

export default function Vacantes() {
  return (
    <main className="page">
      <h1>Trabaje con nosotros</h1>
      <p className="lead" style={{ marginBottom: 24 }}>
        Buscamos personas para cocina y servicio en comedores de La Laguna.
      </p>
      <JobsSection />
    </main>
  );
}
