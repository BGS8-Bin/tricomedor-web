"use client";

import { useState } from "react";
import { ICONS, LineIcon } from "./LineIcons";
import { delay } from "@/lib/motion";
import s from "./Home.module.scss";

// Textos entregados por TriComedor; iconos de línea propios del sitio.
const VALUE = [
  {
    t: "Inocuidad alimentaria",
    d: "Procesos orientados a prevenir riesgos y proteger la salud de nuestros comensales.",
    i: "shield" as const,
  },
  {
    t: "Solidez administrativa",
    d: "Planeación financiera, control de costos y gestión eficiente de los recursos.",
    i: "chart" as const,
  },
  {
    t: "Capacidad operativa",
    d: "Organización, infraestructura y personal para atender operaciones de gran volumen.",
    i: "plant" as const,
  },
  {
    t: "Cumplimiento normativo",
    d: "Compromiso con las obligaciones fiscales, laborales, sanitarias y contractuales.",
    i: "doc" as const,
  },
  {
    t: "Experiencia gastronómica",
    d: "Conocimiento técnico en preparación de alimentos y desarrollo de menús.",
    i: "chef" as const,
  },
  {
    t: "Atención personalizada",
    d: "Soluciones diseñadas conforme a las necesidades específicas de cada cliente.",
    i: "person" as const,
  },
  {
    t: "Mejora continua",
    d: "Evaluación del desempeño, seguimiento de indicadores y optimización de procesos.",
    i: "cycle" as const,
  },
  {
    t: "Capital humano",
    d: "Selección, capacitación y supervisión del personal responsable de cada operación.",
    i: "team" as const,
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
              <span className={s.vIcon}>
                <LineIcon d={ICONS[x.i]} />
              </span>
              <b>{x.t}</b>
            </button>
            <p>{x.d}</p>
          </li>
        );
      })}
    </ul>
  );
}
