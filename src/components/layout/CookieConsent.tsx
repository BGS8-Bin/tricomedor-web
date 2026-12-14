"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_PREFS_EVENT, setConsent, useConsent } from "@/lib/consent";
import s from "./CookieConsent.module.scss";

/** Banner de cookies: aparece mientras no haya decisión o cuando se abren las preferencias. */
export function CookieConsent() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = consent === null || reopened;

  useEffect(() => {
    const h = () => setReopened(true);
    window.addEventListener(OPEN_PREFS_EVENT, h);
    return () => window.removeEventListener(OPEN_PREFS_EVENT, h);
  }, []);

  // Expone la altura del banner para que el botón de preguntas frecuentes no quede debajo.
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!visible || !el) {
      root.style.removeProperty("--cookie-h");
      return;
    }
    const ro = new ResizeObserver(() => root.style.setProperty("--cookie-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--cookie-h");
    };
  }, [visible]);

  if (!visible) return null;

  const decide = (v: "accepted" | "rejected") => {
    setConsent(v);
    setReopened(false);
  };

  return (
    <div ref={ref} className={s.bar} role="region" aria-label="Preferencias de cookies">
      <p>
        Usamos cookies de terceros (Google Maps) solo si usted lo acepta. Consulte el{" "}
        <Link href="/aviso-de-privacidad/">aviso de privacidad</Link>.
      </p>
      <div className={s.actions}>
        <button type="button" className="btn btn-o" onClick={() => decide("rejected")}>
          Rechazar
        </button>
        <button type="button" className="btn btn-p" onClick={() => decide("accepted")}>
          Aceptar
        </button>
      </div>
    </div>
  );
}

/** Enlace del pie para volver a abrir el banner. */
export function CookiePrefsLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_PREFS_EVENT))}>
      Preferencias de cookies
    </button>
  );
}
