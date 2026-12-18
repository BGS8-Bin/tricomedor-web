import { faq } from "@/content/faq";
import { Chevron } from "@/components/ui/Icons";
import { OpenChatButton } from "@/components/faq/OpenChatButton";
import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";
import { pageMeta, type ViewProps } from "./meta";
import p from "@/components/ui/Pages.module.scss";

export const faqMeta = (lang: Lang) => {
  const t = dict(lang).faqPage;
  return pageMeta("faq", t.metaTitle, t.metaDesc);
};

export function FaqView({ lang }: ViewProps) {
  const d = dict(lang);
  const t = d.faqPage;
  const topics = faq(lang);

  // FAQPage solo con respuestas confirmadas.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: d.htmlLang,
    mainEntity: topics
      .flatMap((x) => x.items)
      .filter((it) => it.answer !== null)
      .map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: [it.answer, ...(it.list ?? [])].join(" ") },
      })),
  };

  return (
    <main className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1>{t.title}</h1>
      <p className={`lead ${p.intro}`}>{t.intro}</p>
      {topics.map((x, k) => (
        <section key={x.topic} aria-labelledby={`t-${k}`}>
          <h2 id={`t-${k}`} className={p.topic}>
            {x.topic}
          </h2>
          <div className={p.rows}>
            {x.items.map((it) => (
              <details key={it.q} className={`${p.row} ${p.faqRow}`}>
                <summary>
                  <b>{it.q}</b>
                  <Chevron className={p.chev} />
                </summary>
                <div className={p.body}>
                  {it.answer === null ? (
                    <p>
                      {d.faq.pending} <span className="tag tag-pend">{d.faq.pendingTag}</span>
                    </p>
                  ) : (
                    <p>{it.answer}</p>
                  )}
                  {it.list && (
                    <ul>
                      {it.list.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
      <div className={p.chatCta}>
        <p>{t.chatCta}</p>
        <OpenChatButton />
      </div>
    </main>
  );
}
