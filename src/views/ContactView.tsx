import { ContactForm } from "@/components/forms/ContactForm";
import { MapPreview } from "@/components/ui/MapPreview";
import { SITE } from "@/lib/site";
import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";
import { pageMeta, type ViewProps } from "./meta";
import p from "@/components/ui/Pages.module.scss";

export const contactMeta = (lang: Lang) => {
  const t = dict(lang).contactPage;
  return pageMeta("contact", t.metaTitle, t.metaDesc);
};

export function ContactView({ lang }: ViewProps) {
  const d = dict(lang);
  const t = d.contactPage;
  return (
    <main className="page">
      <h1>{t.title}</h1>
      <p className={p.statement}>{t.statement}</p>
      <p className={`lead ${p.intro}`}>{t.intro}</p>
      <ContactForm />
      <dl className={p.facts}>
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
          </dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>{SITE.email}</dd>
        </div>
        <div>
          <dt>{t.offices}</dt>
          <dd>
            {SITE.address.street}, {SITE.address.area}
          </dd>
        </div>
      </dl>
      <MapPreview />
      <a className={`btn btn-o ${p.mapLink}`} href={SITE.mapsUrl} target="_blank" rel="noopener">
        {d.map.directions}
      </a>
    </main>
  );
}
