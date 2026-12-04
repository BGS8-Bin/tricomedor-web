"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { JOBS } from "@/content/jobs";
import { PREVIEW } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

const MAX_MB = 4;

/** Valida en el navegador: tamaño y firma binaria %PDF-. En producción se repite en el servidor. */
async function checkPdf(f: File | undefined): Promise<string> {
  if (!f) return "Adjunte su CV en PDF.";
  if (f.size > MAX_MB * 1024 * 1024) return `El archivo pesa más de ${MAX_MB} MB.`;
  const head = new TextDecoder().decode(await f.slice(0, 5).arrayBuffer());
  if (head !== "%PDF-") return "El archivo no es un PDF válido.";
  return "";
}

export function JobsSection() {
  const [vac, setVac] = useState(JOBS[0]?.title ?? "Solicitud general");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  function apply(title: string) {
    setVac(title);
    titleRef.current?.scrollIntoView();
    nameRef.current?.focus({ preventScroll: true });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNote("");
    const f = new FormData(e.currentTarget);
    let m = "";
    if (!String(f.get("nombre")).trim()) m = "Escriba su nombre completo.";
    else if (!/^\S+@\S+\.\S+$/.test(String(f.get("correo")))) m = "Escriba un correo válido.";
    else if (!String(f.get("telefono")).trim()) m = "Escriba un teléfono de contacto.";
    else m = await checkPdf(f.get("cv") instanceof File && (f.get("cv") as File).size ? (f.get("cv") as File) : undefined);
    if (!m && !f.get("privacidad")) m = "Acepte el aviso de privacidad para continuar.";
    if (m) {
      setError(m);
      return;
    }
    setNote(
      PREVIEW
        ? "Vista previa: el CV se validó en su dispositivo, pero aún no se envía. En el sitio final llegará como adjunto al correo de Recursos Humanos, sin guardarse en el servidor."
        : "Recibimos su solicitud. Recursos Humanos se pondrá en contacto con usted.",
    );
  }

  return (
    <>
      <div>
        {JOBS.map((j) => (
          <div key={j.title} className={`${p.job} rv`} data-io>
            <h3>
              {j.title} {j.example && <span className="tag">Ejemplo</span>}
            </h3>
            <small>{j.meta}</small>
            <button type="button" onClick={() => apply(j.title)}>
              Postularme →
            </button>
          </div>
        ))}
      </div>

      <h2 id="aplicar" ref={titleRef} className={p.formTitle}>
        Enviar solicitud
      </h2>
      <form className={`form ${p.twoCol}`} onSubmit={onSubmit} noValidate>
        <label className="fld">
          Nombre completo
          <input ref={nameRef} name="nombre" autoComplete="name" required />
        </label>
        <label className="fld">
          Correo electrónico
          <input name="correo" type="email" autoComplete="email" required />
        </label>
        <label className="fld">
          Teléfono
          <input name="telefono" type="tel" autoComplete="tel" required />
        </label>
        <label className="fld">
          Vacante
          <select name="vacante" value={vac} onChange={(e) => setVac(e.target.value)}>
            {JOBS.map((j) => (
              <option key={j.title}>{j.title}</option>
            ))}
            <option>Solicitud general</option>
          </select>
        </label>
        <label className={`fld ${p.full}`}>
          CV en PDF (máximo {MAX_MB} MB)
          <input name="cv" type="file" accept="application/pdf,.pdf" required />
        </label>
        {error && (
          <p className="err" role="alert">
            {error}
          </p>
        )}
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
    </>
  );
}
