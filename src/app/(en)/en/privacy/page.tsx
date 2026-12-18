import Link from "next/link";
import { ROUTES } from "@/i18n/routes";
import { pageMeta } from "@/views/meta";
import p from "@/components/ui/Pages.module.scss";

export const metadata = pageMeta(
  "privacy",
  "Privacy notice",
  "TriComedor's privacy notice is published in Spanish, the version that governs under Mexican law.",
);

// El aviso integral solo existe en español. Una traducción debe hacerla o validarla el asesor legal de TriComedor.
export default function Privacy() {
  return (
    <main className="page">
      <h1>Privacy notice</h1>
      <div className={p.prose}>
        <p>
          TriComedor Industrial Lagunero, S.A. de C.V. publishes its comprehensive privacy notice in Spanish, the version
          that governs under Mexico&apos;s Federal Law on the Protection of Personal Data Held by Private Parties.
        </p>
        <p>
          It explains what personal data we collect, how we use it, and how you can exercise your rights. We only load
          third-party cookies (Google Maps) if you accept them.
        </p>
      </div>
      <Link className="btn btn-p" href={ROUTES.privacy.es} hrefLang="es" style={{ marginTop: 24 }}>
        Read the privacy notice (Spanish)
      </Link>
    </main>
  );
}
