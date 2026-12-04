import { SITE } from "@/lib/site";
import s from "./MapPreview.module.scss";

const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Blvd. Independencia 3699, local 21A, Col. El Fresno, 27018 Torreón, Coah.",
)}&output=embed&hl=es`;

/** Mapa de Google Maps (inserción sin API key). */
export function MapPreview({ className }: { className?: string }) {
  return (
    <div className={`${s.map} ${className ?? ""}`}>
      <iframe
        src={EMBED}
        title={`Mapa: ${SITE.address.oneLine}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
