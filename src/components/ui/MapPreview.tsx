import { SITE } from "@/lib/site";
import s from "./MapPreview.module.scss";

/** Marcador de posición del mapa. En producción se reemplaza por el mapa de Google Maps. */
export function MapPreview({ className }: { className?: string }) {
  return (
    <div
      className={`${s.map} ${className ?? ""}`}
      role="img"
      aria-label={`Ubicación de TriComedor: ${SITE.address.oneLine}`}
    >
      <span className={s.pin} aria-hidden="true">
        <svg width="40" height="52" viewBox="0 0 40 52">
          <path d="M20 0C9 0 0 9 0 20c0 15 20 32 20 32s20-17 20-32C40 9 31 0 20 0z" fill="#C8323F" />
          <circle cx="20" cy="20" r="7" fill="#fff" />
        </svg>
      </span>
      <span className={s.label}>
        <b>{SITE.address.oneLine}</b>
        <br />
        Vista previa: el sitio final mostrará aquí el mapa interactivo de Google Maps.
      </span>
    </div>
  );
}
