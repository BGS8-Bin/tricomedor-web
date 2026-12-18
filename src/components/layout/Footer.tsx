import Link from "next/link";
import { asset, PREVIEW, SITE } from "@/lib/site";
import { dict } from "@/i18n/dict";
import { path, type Lang } from "@/i18n/routes";
import { CookiePrefsLink } from "./CookieConsent";
import s from "./Footer.module.scss";

export function Footer({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const t = d.footer;
  const n = d.nav;
  return (
    <footer className={s.ftr}>
      <img className={s.logo} src={asset("/media/wordmark.png")} alt="TriComedor" width={140} height={25} />
      <div className={s.cols}>
        <div>
          <h3>{t.contact}</h3>
          <p>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <br />
            {SITE.email}
            <br />
            {d.hours}
          </p>
        </div>
        <div>
          <h3>{t.offices}</h3>
          <p>
            {SITE.address.street}
            <br />
            {SITE.address.area}
          </p>
        </div>
        <div>
          <h3>{t.site}</h3>
          <p>
            <Link href={path(lang, "services")}>{n.services}</Link> ·{" "}
            <Link href={path(lang, "gallery")}>{n.gallery}</Link> · <Link href={path(lang, "jobs")}>{n.jobs}</Link> ·{" "}
            <Link href={path(lang, "contact")}>{n.contact}</Link> · <Link href={path(lang, "faq")}>{n.faq}</Link>
          </p>
        </div>
      </div>
      <p className={s.legal}>
        © {new Date().getFullYear()} TriComedor · <Link href={path(lang, "privacy")}>{t.privacy}</Link> ·{" "}
        <CookiePrefsLink className={s.linkBtn} />
        {PREVIEW && (
          <>
            <br />
            {t.preview}
          </>
        )}
      </p>
    </footer>
  );
}
