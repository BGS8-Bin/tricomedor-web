import Link from "next/link";
import { Gallery } from "@/components/gallery/Gallery";
import { gallery } from "@/content/gallery";
import { dict } from "@/i18n/dict";
import { path, type Lang } from "@/i18n/routes";
import { pageMeta, type ViewProps } from "./meta";
import p from "@/components/ui/Pages.module.scss";

export const galleryMeta = (lang: Lang) => {
  const t = dict(lang).galleryPage;
  return pageMeta("gallery", t.metaTitle, t.metaDesc);
};

export function GalleryView({ lang }: ViewProps) {
  const d = dict(lang);
  const t = d.galleryPage;
  return (
    <main className="page">
      <h1>{t.title}</h1>
      <p className={`lead ${p.intro}`}>{t.intro}</p>
      <Gallery photos={gallery(lang)} />
      <p className={p.statement} style={{ marginTop: 40 }}>
        {t.statement}
      </p>
      <Link className="btn btn-p" href={path(lang, "contact")}>
        {d.nav.cta}
      </Link>
    </main>
  );
}
