"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { dict } from "@/i18n/dict";
import { path } from "@/i18n/routes";
import { useLang } from "@/i18n/useLang";
import { PREVIEW } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState("");
  const lang = useLang();
  const d = dict(lang);
  const t = d.form;
  const { diners, frequency, cities } = d.options;

  // Precarga los tres datos del formulario rápido del inicio (?com=&fre=&ciu=).
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form) return;
    for (const k of ["com", "fre", "ciu"]) {
      const v = qs.get(k);
      const el = form.elements.namedItem(k);
      if (v && el instanceof HTMLSelectElement && [...el.options].some((o) => o.value === v)) el.value = v;
    }
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNote(
      PREVIEW ? t.previewNote : t.okNote,
    );
  }

  return (
    <form ref={formRef} className={`form ${p.twoCol}`} onSubmit={onSubmit}>
      <label className="fld">
        {t.nameCompany}
        <input name="nombre" autoComplete="organization" required />
      </label>
      <label className="fld">
        {t.email}
        <input name="correo" type="email" autoComplete="email" required />
      </label>
      <label className="fld">
        {t.phone}
        <input name="telefono" type="tel" autoComplete="tel" />
      </label>
      <label className="fld">
        {t.diners}
        <select name="com">
          {diners.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld">
        {t.frequency}
        <select name="fre">
          {frequency.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld">
        {t.city}
        <select name="ciu">
          {cities.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className={`fld ${p.full}`}>
        {t.comments}
        <textarea name="comentarios" />
      </label>
      <label className="chk">
        <input type="checkbox" name="privacidad" required />
        <span>
          {t.acceptPre} <Link href={path(lang, "privacy")}>{t.acceptLink}</Link>.
        </span>
      </label>
      <button className="btn btn-p" type="submit">
        {t.send}
      </button>
      {note && (
        <p className="note" role="status">
          {note}
        </p>
      )}
    </form>
  );
}
