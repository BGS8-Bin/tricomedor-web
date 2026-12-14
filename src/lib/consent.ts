"use client";

import { useSyncExternalStore } from "react";

/** Consentimiento de cookies de terceros (hoy solo Google Maps). Se guarda en este navegador. */
export type Consent = "accepted" | "rejected" | null;

const KEY = "tc-consent";
const EVENT = "tc:consent";
/** Evento para volver a mostrar el banner (enlace "Preferencias de cookies"). */
export const OPEN_PREFS_EVENT = "tc:cookie-prefs";

function read(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "accepted" || v === "rejected" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(v: Exclude<Consent, null>) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    // Sin almacenamiento disponible: la decisión vale solo para esta página.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Devuelve `undefined` durante el render del servidor (aún no se sabe). */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}
