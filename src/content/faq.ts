import { dict } from "@/i18n/dict";
import type { Lang } from "@/i18n/routes";
import { SITE } from "@/lib/site";

/** Respuestas fijas (sin IA). `answer: null` = pendiente de confirmar por TriComedor. */
export type FaqItem = { q: string; answer: string | null; list?: string[]; next?: "jobs" };
export type FaqTopic = { topic: string; items: FaqItem[] };

export function faq(lang: Lang): FaqTopic[] {
  const t = dict(lang);
  const { q, topics } = t.faq;
  return [
    {
      topic: topics.service,
      items: [
        { q: q.who, answer: q.whoA },
        { q: q.what, answer: t.faq.offer, list: t.services.map((s) => s.title) },
        { q: q.min, answer: null },
        { q: q.onsite, answer: null },
        { q: q.diets, answer: q.dietsA },
      ],
    },
    {
      topic: topics.hiring,
      items: [
        { q: q.how, answer: q.howA(SITE.phone, SITE.email) },
        { q: q.visit, answer: null },
        { q: q.equip, answer: q.equipA },
        { q: q.start, answer: null },
      ],
    },
    {
      topic: topics.safety,
      items: [
        { q: q.hygiene, answer: q.hygieneA },
        { q: q.staff, answer: q.staffA },
        { q: q.cert, answer: q.certA },
      ],
    },
    {
      topic: topics.location,
      items: [
        { q: q.cities, answer: q.citiesA },
        { q: q.hours, answer: q.hoursA(t.hours, SITE.phone) },
        { q: q.where, answer: SITE.address.oneLine },
      ],
    },
    {
      topic: topics.jobs,
      items: [
        { q: q.apply, answer: q.applyA, next: "jobs" },
        { q: q.cvAny, answer: null },
      ],
    },
  ];
}
