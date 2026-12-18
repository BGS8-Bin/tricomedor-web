"use client";

import { useState } from "react";
import { ICONS, LineIcon } from "./LineIcons";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import { delay } from "@/lib/motion";
import s from "./Home.module.scss";

/** Propuesta de valor: icono y título; la descripción se abre al tocar. Uno abierto a la vez. */
export function ValueGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const VALUE = dict(useLang()).home.value;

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
