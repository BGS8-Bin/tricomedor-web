"use client";

import { useRouter } from "next/navigation";
import { dict } from "@/i18n/dict";
import { path } from "@/i18n/routes";
import { useLang } from "@/i18n/useLang";
import { delay } from "@/lib/motion";

/** Tres datos rápidos; continúa en /contacto con los valores precargados. */
export function QuickForm({ className }: { className?: string }) {
  const router = useRouter();
  const lang = useLang();
  const d = dict(lang);
  const t = d.quick;
  const { diners, frequency, cities } = d.options;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const qs = new URLSearchParams({
      com: String(f.get("com")),
      fre: String(f.get("fre")),
      ciu: String(f.get("ciu")),
    });
    router.push(`${path(lang, "contact")}?${qs}`);
  }

  return (
    <form className={`form ${className ?? ""}`} onSubmit={onSubmit} data-io>
      <label className="fld rv" style={delay(2)}>
        {t.diners}
        <select name="com" defaultValue={diners[1]}>
          {diners.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld rv" style={delay(3)}>
        {t.frequency}
        <select name="fre">
          {frequency.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld rv" style={delay(4)}>
        {t.city}
        <select name="ciu">
          {cities.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <button className="btn btn-p rv" style={delay(5)} type="submit">
        {t.go}
      </button>
    </form>
  );
}
