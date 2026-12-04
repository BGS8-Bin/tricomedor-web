import type { Metadata } from "next";
import { FAQ, PENDING_TEXT } from "@/content/faq";
import { Chevron } from "@/components/ui/Icons";
import { OpenChatButton } from "@/components/faq/OpenChatButton";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre el servicio de comedor industrial de TriComedor: contratación, inocuidad, cobertura y empleo.",
};

// FAQPage solo con respuestas confirmadas.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.flatMap((t) => t.items)
    .filter((it) => it.answer !== null)
    .map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: [it.answer, ...(it.list ?? [])].join(" ") },
    })),
};

export default function Preguntas() {
  return (
    <main className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1>Preguntas frecuentes</h1>
      <p className={`lead ${p.intro}`}>Respuestas rápidas sobre nuestro servicio.</p>
      {FAQ.map((t) => (
        <section key={t.topic} aria-labelledby={`t-${t.topic}`}>
          <h2 id={`t-${t.topic}`} className={p.topic}>
            {t.topic}
          </h2>
          <div className={p.rows}>
            {t.items.map((it) => (
              <details key={it.q} className={`${p.row} ${p.faqRow}`}>
                <summary>
                  <b>{it.q}</b>
                  <Chevron className={p.chev} />
                </summary>
                <div className={p.body}>
                  {it.answer === null ? (
                    <p>
                      {PENDING_TEXT} <span className="tag tag-pend">Por confirmar</span>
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
        <p>¿Prefiere preguntar directamente? Escriba su duda y le mostramos la respuesta.</p>
        <OpenChatButton />
      </div>
    </main>
  );
}
