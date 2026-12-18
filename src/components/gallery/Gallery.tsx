"use client";

import { useEffect, useState } from "react";
import type { Photo } from "@/content/gallery";
import { asset } from "@/lib/site";
import { Close } from "@/components/ui/Icons";
import { useSheet } from "@/components/ui/useSheet";
import sheet from "@/components/ui/Sheet.module.scss";
import p from "@/components/ui/Pages.module.scss";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";

/** Cuadrícula de fotos con visor ampliado (Escape cierra; flechas cambian de foto). */
export function Gallery({ photos }: { photos: Photo[] }) {
  const viewer = useSheet();
  const { open, show, hide, panelRef } = viewer;
  const [idx, setIdx] = useState(0);
  const t = dict(useLang()).gallery;
  const n = photos.length;
  const cur = photos[idx];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, n]);

  return (
    <>
      <ul className={p.grid}>
        {photos.map((ph, i) => (
          <li key={ph.src}>
            <button
              type="button"
              onClick={() => {
                setIdx(i);
                show();
              }}
              aria-label={`${t.enlarge}: ${ph.alt}`}
            >
              <img src={asset(ph.src)} alt="" loading={i > 5 ? "lazy" : undefined} style={{ objectPosition: ph.pos }} />
              <span>{ph.cap}</span>
            </button>
          </li>
        ))}
      </ul>

      <div
        className={`${sheet.sheet} ${p.viewer}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.viewer}
        hidden={!open}
        onClick={(e) => {
          if (e.target === e.currentTarget) hide();
        }}
      >
        <div className={`${sheet.panel} ${p.viewerPanel}`} ref={panelRef}>
          <div className={p.viewerBar}>
            <span aria-live="polite">
              {idx + 1} / {n}
            </span>
            <button type="button" onClick={hide} aria-label={t.close} data-autofocus>
              <Close />
            </button>
          </div>
          {cur && <img src={asset(cur.src)} alt={cur.alt} />}
          {cur && <p>{cur.cap}</p>}
          {n > 1 && (
            <div className={p.viewerBar}>
              <button type="button" onClick={() => setIdx((i) => (i - 1 + n) % n)}>
                {t.prev}
              </button>
              <button type="button" onClick={() => setIdx((i) => (i + 1) % n)}>
                {t.next}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
