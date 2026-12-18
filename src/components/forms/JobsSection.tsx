"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { dict } from "@/i18n/dict";
import { path } from "@/i18n/routes";
import { useLang } from "@/i18n/useLang";
import type { Dict } from "@/i18n/dict";
import { PREVIEW } from "@/lib/site";
import p from "@/components/ui/Pages.module.scss";

const MAX_MB = 4;

/** Valida en el navegador: tamaño y firma binaria %PDF-. En producción se repite en el servidor. */
async function checkPdf(f: File | undefined, t: Dict["jobs"]): Promise<string> {
  if (!f) return t.errNoCv;
  if (f.size > MAX_MB * 1024 * 1024) return t.errSize(MAX_MB);
  const head = new TextDecoder().decode(await f.slice(0, 5).arrayBuffer());
  if (head !== "%PDF-") return t.errPdf;
  return "";
}

export function JobsSection() {
  const lang = useLang();
  const d = dict(lang);
  const t = d.jobs;
  const JOBS = t.list;
  const [vac, setVac] = useState(JOBS[0]?.title ?? t.general);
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
    if (!String(f.get("nombre")).trim()) m = t.errName;
    else if (!/^\S+@\S+\.\S+$/.test(String(f.get("correo")))) m = t.errEmail;
    else if (!String(f.get("telefono")).trim()) m = t.errPhone;
    else m = await checkPdf(f.get("cv") instanceof File && (f.get("cv") as File).size ? (f.get("cv") as File) : undefined, t);
    if (!m && !f.get("privacidad")) m = t.errPrivacy;
    if (m) {
      setError(m);
      return;
    }
    setNote(
      PREVIEW ? t.previewNote : t.okNote,
    );
  }

  return (
    <>
      <div>
        {JOBS.map((j) => (
          <div key={j.title} className={`${p.job} rv`} data-io>
            <h3>
              {j.title} {j.example && <span className="tag">{t.example}</span>}
            </h3>
            <small>{j.meta}</small>
            <button type="button" onClick={() => apply(j.title)}>
              {t.apply}
            </button>
          </div>
        ))}
      </div>

      <h2 id="aplicar" ref={titleRef} className={p.formTitle}>
        {t.formTitle}
      </h2>
      <form className={`form ${p.twoCol}`} onSubmit={onSubmit} noValidate>
        <label className="fld">
          {d.form.fullName}
          <input ref={nameRef} name="nombre" autoComplete="name" required />
        </label>
        <label className="fld">
          {d.form.email}
          <input name="correo" type="email" autoComplete="email" required />
        </label>
        <label className="fld">
          {d.form.phone}
          <input name="telefono" type="tel" autoComplete="tel" required />
        </label>
        <label className="fld">
          {t.position}
          <select name="vacante" value={vac} onChange={(e) => setVac(e.target.value)}>
            {JOBS.map((j) => (
              <option key={j.title}>{j.title}</option>
            ))}
            <option>{t.general}</option>
          </select>
        </label>
        <label className={`fld ${p.full}`}>
          {t.cv(MAX_MB)}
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
            {d.form.acceptPre} <Link href={path(lang, "privacy")}>{d.form.acceptLink}</Link>.
          </span>
        </label>
        <button className="btn btn-p" type="submit">
          {d.form.send}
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
