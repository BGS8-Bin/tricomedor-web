"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { asset, NAV, SITE } from "@/lib/site";
import { Close, MenuIcon } from "@/components/ui/Icons";
import { useSheet } from "@/components/ui/useSheet";
import sheet from "@/components/ui/Sheet.module.scss";
import s from "./Header.module.scss";

export function Header() {
  const menu = useSheet();
  const { open, show, hide, panelRef } = menu;
  const pathname = usePathname();
  const { setOpen } = menu;

  // Cierra el menú al navegar.
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  return (
    <>
      <div className={s.stripe} aria-hidden="true">
        <i style={{ flex: 30, background: "#F28705" }} />
        <i style={{ flex: 45, background: "#F24B59" }} />
        <i style={{ flex: 25, background: "#F2CD5C" }} />
      </div>
      <header className={s.hdr}>
        <Link className={s.brand} href="/" aria-label="TriComedor, ir al inicio">
          <img src={asset("/media/iso.png")} alt="" width={34} height={32} />
          <img src={asset("/media/wordmark.png")} alt="TriComedor" width={124} height={22} />
        </Link>

        <nav className={s.dnav} aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <span className={s.tel}>{SITE.phone}</span>
          <Link className="btn btn-p" href="/contacto/">
            Solicitar propuesta
          </Link>
        </nav>

        <button className={s.menuBtn} type="button" onClick={show} aria-haspopup="dialog">
          Menú <MenuIcon />
        </button>
        <i className={s.prog} data-prog aria-hidden="true" />
      </header>

      <div className={sheet.sheet} role="dialog" aria-modal="true" aria-label="Menú" hidden={!open}>
        <div
          className={sheet.panel}
          ref={panelRef}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className={sheet.head}>
            <div>
              <b>Menú</b>
            </div>
            <button className={sheet.x} type="button" onClick={hide} aria-label="Cerrar menú">
              <Close />
            </button>
          </div>
          <nav className={s.navList} aria-label="Principal">
            <Link href="/">
              Inicio <span aria-hidden="true">→</span>
            </Link>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <div className={s.navFoot}>
            <Link className="btn btn-p" href="/contacto/">
              Solicitar propuesta
            </Link>
            <p>
              {SITE.phone} · {SITE.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
