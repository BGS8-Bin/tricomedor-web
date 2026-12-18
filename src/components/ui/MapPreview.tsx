"use client";

import { setConsent, useConsent } from "@/lib/consent";
import { SITE } from "@/lib/site";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import s from "./MapPreview.module.scss";

const embed = (hl: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    "Blvd. Independencia 3699, local 21A, Col. El Fresno, 27018 Torreón, Coah.",
  )}&output=embed&hl=${hl}`;

/** Mapa de Google Maps (inserción sin API key). Solo se carga con consentimiento de cookies. */
export function MapPreview({ className }: { className?: string }) {
  const consent = useConsent();
  const t = dict(useLang()).map;

  return (
    <div className={`${s.map} ${className ?? ""}`}>
      {consent === "accepted" ? (
        <iframe
          src={embed(t.hl)}
          title={`${t.title}: ${SITE.address.oneLine}`}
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
                {t.load}
              </button>
              <small>{t.note}</small>
            </>
          )}
        </div>
      )}
    </div>
  );
}
