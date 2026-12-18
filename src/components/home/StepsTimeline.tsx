"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Home.module.scss";

// Pasos de TriComedor, con la descripción reducida a una línea (pendiente de aprobación del cliente).
const STEPS = [
  { t: "Diagnóstico de necesidades", d: "Comensales, turnos, instalaciones y presupuesto." },
  { t: "Diseño de la solución", d: "Menús, personal, infraestructura y modelo de servicio." },
  { t: "Propuesta técnica y económica", d: "Alcances y condiciones claras, a su medida." },
  { t: "Implementación", d: "Equipamiento, personal, capacitación y abasto." },
  { t: "Inicio de operaciones", d: "Apertura supervisada con los estándares acordados." },
  { t: "Seguimiento y mejora continua", d: "Indicadores, satisfacción y calidad en mejora constante." },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Línea de tiempo ligada al scroll: la línea se llena y cada paso se enciende al alcanzarlo.
 * Celular: vertical. Escritorio: horizontal. Sin JS o con movimiento reducido, todo se ve encendido.
 */
export function StepsTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(1);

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
