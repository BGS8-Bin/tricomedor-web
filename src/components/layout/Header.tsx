"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { asset, SITE } from "@/lib/site";
import { dict } from "@/i18n/dict";
import { counterpart, path } from "@/i18n/routes";
import { useLang } from "@/i18n/useLang";
import { Close, MenuIcon } from "@/components/ui/Icons";
import { useSheet } from "@/components/ui/useSheet";
import sheet from "@/components/ui/Sheet.module.scss";
import s from "./Header.module.scss";

export function Header() {
  const menu = useSheet();
  const { open, show, hide, panelRef } = menu;
  const pathname = usePathname();
  const lang = useLang();
  const t = dict(lang).nav;
  const { setOpen } = menu;
  const other = counterpart(pathname);

  const nav = [
    { href: path(lang, "services"), label: t.services },
    { href: path(lang, "gallery"), label: t.gallery },
    { href: path(lang, "faq"), label: t.faq },
    { href: path(lang, "jobs"), label: t.jobs },
    { href: path(lang, "contact"), label: t.contact },
  ];

  // Cierra el menú al navegar.
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  const switcher = (
    <Link className={s.lang} href={other.href} hrefLang={other.lang} lang={other.lang} aria-label={t.switchAria}>
      {t.switchLabel}
    </Link>
  );

  return (
    <>
      <div className={s.stripe} aria-hidden="true">
        <i style={{ flex: 30, background: "#F28705" }} />
        <i style={{ flex: 45, background: "#F24B59" }} />
        <i style={{ flex: 25, background: "#F2CD5C" }} />
      </div>
      <header className={s.hdr}>
        <Link className={s.brand} href={path(lang, "home")} aria-label={t.homeAria}>
          <img src={asset("/media/iso.png")} alt="" width={34} height={32} />
          <img src={asset("/media/wordmark.png")} alt="TriComedor" width={124} height={22} />
        </Link>

        <div className={s.right}>
          <nav className={s.dnav} aria-label={t.main}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <Link className="btn btn-p" href={path(lang, "contact")}>
              {t.cta}
            </Link>
          </nav>
          {switcher}
          <button className={s.menuBtn} type="button" onClick={show} aria-haspopup="dialog">
            {t.menu} <MenuIcon />
          </button>
        </div>
        <i className={s.prog} data-prog aria-hidden="true" />
      </header>

      <div className={sheet.sheet} role="dialog" aria-modal="true" aria-label={t.menu} hidden={!open}>
        <div
          className={sheet.panel}
          ref={panelRef}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className={sheet.head}>
            <div>
              <b>{t.menu}</b>
            </div>
            <button className={sheet.x} type="button" onClick={hide} aria-label={t.closeMenu}>
              <Close />
            </button>
          </div>
          <nav className={s.navList} aria-label={t.main}>
            <Link href={path(lang, "home")}>
              {t.home} <span aria-hidden="true">→</span>
            </Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <div className={s.navFoot}>
            <Link className="btn btn-p" href={path(lang, "contact")}>
              {t.cta}
            </Link>
            <p>
              {SITE.phone} · {dict(lang).hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
