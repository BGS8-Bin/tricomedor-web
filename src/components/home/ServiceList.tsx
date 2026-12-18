"use client";

import { useState } from "react";
import { Chevron } from "@/components/ui/Icons";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import { ICONS, LineIcon } from "./LineIcons";
import { delay } from "@/lib/motion";
import s from "./Home.module.scss";

/** Servicios del inicio: cada uno se despliega en el lugar, sin salir de la página. Uno abierto a la vez. */
export function ServiceList() {
  const [open, setOpen] = useState<number | null>(null);
  const SERVICES = dict(useLang()).services;

  return (
    <ul className={s.svc} data-io>
      {SERVICES.map((sv, i) => {
        const on = open === i;
        const id = `svc-${i}`;
        return (
          <li key={sv.title} className={`rv ${on ? s.on : ""}`} style={delay(i)}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : i)}>
                <span className={s.sIcon}>
                  <LineIcon d={ICONS[sv.icon]} />
                </span>
                <b>{sv.title}</b>
                <Chevron />
              </button>
            </h3>
            <div id={id} className={s.svcBody} role="region" aria-label={sv.title} hidden={!on}>
              <p>{sv.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
