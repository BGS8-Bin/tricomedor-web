import Link from "next/link";
import { Chevron } from "@/components/ui/Icons";
import { ICONS, LineIcon } from "@/components/home/LineIcons";
import { dict } from "@/i18n/dict";
import { path, type Lang } from "@/i18n/routes";
import { pageMeta, type ViewProps } from "./meta";
import p from "@/components/ui/Pages.module.scss";

export const servicesMeta = (lang: Lang) => {
  const t = dict(lang).servicesPage;
  return pageMeta("services", t.metaTitle, t.metaDesc);
};

export function ServicesView({ lang }: ViewProps) {
  const d = dict(lang);
  const t = d.servicesPage;
  return (
    <main className="page">
      <h1>{t.title}</h1>
      <p className={`lead ${p.intro}`}>{t.intro}</p>
      <div className={p.rows}>
        {d.services.map((sv) => (
          <details key={sv.title} className={`${p.row} ${p.wide} rv`} data-io>
            <summary>
              <span className={p.sIcon}>
                <LineIcon d={ICONS[sv.icon]} />
              </span>
              <b>{sv.title}</b>
              <span>{sv.short}</span>
              <Chevron className={p.chev} />
            </summary>
            <p className={p.body}>{sv.detail}</p>
          </details>
        ))}
      </div>
      <p className={p.statement}>{t.statement}</p>
      <Link className="btn btn-p" href={path(lang, "contact")}>
        {d.nav.cta}
      </Link>
    </main>
  );
}
