"use client";

import { useState, type ReactNode } from "react";
import { delay } from "@/lib/motion";
import s from "./Home.module.scss";

const icon = (d: string): ReactNode => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Textos entregados por TriComedor; iconos de línea propios del sitio.
const VALUE = [
  {
    t: "Inocuidad alimentaria",
    d: "Procesos orientados a prevenir riesgos y proteger la salud de nuestros comensales.",
    i: icon("M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4"),
  },
  {
    t: "Solidez administrativa",
    d: "Planeación financiera, control de costos y gestión eficiente de los recursos.",
    i: icon("M4 20h16 M7 16v-5 M12 16V7 M17 16v-8"),
  },
  {
    t: "Capacidad operativa",
    d: "Organización, infraestructura y personal para atender operaciones de gran volumen.",
    i: icon("M3 20h18 M4 20v-9l5 3v-3l5 3V5h5v15 M16 9h1 M16 13h1"),
  },
  {
    t: "Cumplimiento normativo",
    d: "Compromiso con las obligaciones fiscales, laborales, sanitarias y contractuales.",
    i: icon("M6 3h9l4 4v14H6z M14 3v5h5 M9 14l2 2 4-4"),
  },
  {
    t: "Experiencia gastronómica",
    d: "Conocimiento técnico en preparación de alimentos y desarrollo de menús.",
    i: icon("M7 17h10v4H7z M7 17v-4a4 4 0 1 1 2.5-7.2 4 4 0 0 1 5 0A4 4 0 1 1 17 13v4"),
  },
  {
    t: "Atención personalizada",
    d: "Soluciones diseñadas conforme a las necesidades específicas de cada cliente.",
    i: icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0"),
  },
  {
    t: "Mejora continua",
    d: "Evaluación del desempeño, seguimiento de indicadores y optimización de procesos.",
    i: icon("M20 12a8 8 0 1 1-2.3-5.7 M20 4v4h-4 M9 12.5l2 2 4-4"),
  },
  {
    t: "Capital humano",
    d: "Selección, capacitación y supervisión del personal responsable de cada operación.",
    i: icon("M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 14a6 6 0 0 1 3.5 6"),
  },
];

/** Propuesta de valor: icono y título; la descripción se abre al tocar. Uno abierto a la vez. */
export function ValueGrid() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className={s.valueGrid} data-io>
      {VALUE.map((x, i) => {
        const on = open === i;
        return (
          <li key={x.t} className={`rv ${on ? s.on : ""}`} style={delay(i, 0.05, 0.06)}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
              <span className={s.vIcon}>{x.i}</span>
              <b>{x.t}</b>
            </button>
            <p>{x.d}</p>
          </li>
        );
      })}
    </ul>
  );
}
