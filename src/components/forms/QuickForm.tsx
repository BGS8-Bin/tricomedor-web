"use client";

import { useRouter } from "next/navigation";
import { CITIES, DINERS, FREQUENCY } from "@/content/options";
import { delay } from "@/lib/motion";

/** Tres datos rápidos; continúa en /contacto con los valores precargados. */
export function QuickForm({ className }: { className?: string }) {
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const qs = new URLSearchParams({
      com: String(f.get("com")),
      fre: String(f.get("fre")),
      ciu: String(f.get("ciu")),
    });
    router.push(`/contacto/?${qs}`);
  }

  return (
    <form className={`form ${className ?? ""}`} onSubmit={onSubmit} data-io>
      <label className="fld rv" style={delay(2)}>
        Número de comensales
        <select name="com" defaultValue={DINERS[1]}>
          {DINERS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld rv" style={delay(3)}>
        Frecuencia
        <select name="fre">
          {FREQUENCY.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld rv" style={delay(4)}>
        Ciudad
        <select name="ciu">
          {CITIES.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <button className="btn btn-p rv" style={delay(5)} type="submit">
        Continuar
      </button>
    </form>
  );
}
