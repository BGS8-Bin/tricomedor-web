"use client";

import { useEffect, useRef, useState } from "react";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import s from "./Home.module.scss";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Línea de tiempo ligada al scroll: la línea se llena y cada paso se enciende al alcanzarlo.
 * Celular: vertical. Escritorio: horizontal. Sin JS o con movimiento reducido, todo se ve encendido.
 */
export function StepsTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(1);
  const STEPS = dict(useLang()).home.steps;

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desk = matchMedia("(min-width: 1024px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // Vertical: avanza conforme la lista cruza el 60 % de la pantalla. Horizontal: durante media pantalla de scroll.
      setP(desk.matches ? clamp((vh * 0.85 - r.top) / (vh * 0.45)) : clamp((vh * 0.6 - r.top) / r.height));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={ref} className={s.tl} style={{ ["--p" as string]: p.toFixed(3) }}>
      {STEPS.map((x, i) => (
        <li key={x.t} className={p >= i / STEPS.length ? s.on : undefined}>
          <span className={s.tlNum} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{x.t}</h3>
          <p>{x.d}</p>
        </li>
      ))}
    </ol>
  );
}
