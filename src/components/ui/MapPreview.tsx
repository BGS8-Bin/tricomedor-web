"use client";

import { setConsent, useConsent } from "@/lib/consent";
import { SITE } from "@/lib/site";
import s from "./MapPreview.module.scss";

const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Blvd. Independencia 3699, local 21A, Col. El Fresno, 27018 Torreón, Coah.",
)}&output=embed&hl=es`;

/** Mapa de Google Maps (inserción sin API key). Solo se carga con consentimiento de cookies. */
export function MapPreview({ className }: { className?: string }) {
  const consent = useConsent();

  return (
    <div className={`${s.map} ${className ?? ""}`}>
      {consent === "accepted" ? (
        <iframe
          src={EMBED}
          title={`Mapa: ${SITE.address.oneLine}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className={s.off}>
          <p>
            <b>{SITE.address.street}</b>
            <br />
            {SITE.address.area}
          </p>
          {consent !== undefined && (
            <>
              <button type="button" className="btn btn-o" onClick={() => setConsent("accepted")}>
                Cargar mapa
              </button>
              <small>Al cargar el mapa, Google puede usar cookies.</small>
            </>
          )}
        </div>
      )}
    </div>
  );
}
