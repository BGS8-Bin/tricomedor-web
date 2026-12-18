import { JobsSection } from "@/components/forms/JobsSection";
import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";
import { pageMeta, type ViewProps } from "./meta";

export const jobsMeta = (lang: Lang) => {
  const t = dict(lang).jobsPage;
  return pageMeta("jobs", t.metaTitle, t.metaDesc);
};

export function JobsView({ lang }: ViewProps) {
  const t = dict(lang).jobsPage;
  return (
    <main className="page">
      <h1>{t.title}</h1>
      <p className="lead" style={{ marginBottom: 24 }}>
        {t.intro}
      </p>
      <JobsSection />
    </main>
  );
}
