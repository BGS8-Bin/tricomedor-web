"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CITIES, DINERS, FREQUENCY } from "@/content/options";
import { PREVIEW } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [note, setNote] = useState("");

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
      PREVIEW
        ? "Vista previa: este formulario todavía no envía. En el sitio final la solicitud llegará al correo que TriComedor designe y se mostrará una confirmación."
        : "Recibimos su solicitud. Le contactaremos en horario de oficina.",
    );
  }

  return (
    <form ref={formRef} className={`form ${p.twoCol}`} onSubmit={onSubmit}>
      <label className="fld">
        Nombre y empresa
        <input name="nombre" autoComplete="organization" required />
      </label>
      <label className="fld">
        Correo electrónico
        <input name="correo" type="email" autoComplete="email" required />
      </label>
      <label className="fld">
        Teléfono
        <input name="telefono" type="tel" autoComplete="tel" />
      </label>
      <label className="fld">
        Número de comensales
        <select name="com">
          {DINERS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld">
        Frecuencia del servicio
        <select name="fre">
          {FREQUENCY.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="fld">
        Ciudad
        <select name="ciu">
          {CITIES.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className={`fld ${p.full}`}>
        Comentarios
        <textarea name="comentarios" />
      </label>
      <label className="chk">
        <input type="checkbox" name="privacidad" required />
        <span>
          Acepto el <Link href="/aviso-de-privacidad/">aviso de privacidad</Link>.
        </span>
      </label>
      <button className="btn btn-p" type="submit">
        Enviar solicitud
      </button>
      {note && (
        <p className="note" role="status">
          {note}
        </p>
      )}
    </form>
  );
}
