"use client";

import { useRouter, usePathname } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { faq, type FaqItem, type FaqTopic } from "@/content/faq";
import { dict } from "@/i18n/dict";
import { path } from "@/i18n/routes";
import { useLang } from "@/i18n/useLang";
import { asset, SITE } from "@/lib/site";
import { Bubble, Close, Arrow } from "@/components/ui/Icons";
import { useSheet } from "@/components/ui/useSheet";
import sheet from "@/components/ui/Sheet.module.scss";
import s from "./FaqChat.module.scss";

/** Evento global para abrir el chat desde cualquier botón del sitio. */
export const OPEN_FAQ_EVENT = "tc:open-faq";

type Msg = { id: number; who: "bot" | "me"; body: ReactNode };
type Chip = { label: string; alt?: boolean; run: () => void };

const norm = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ");

export function FaqChat() {
  const router = useRouter();
  const pathname = usePathname();
  const lang = useLang();
  const d = dict(lang);
  const t = d.chat;
  const FAQ = faq(lang);
  const ALL = FAQ.flatMap((x) => x.items);
  const STOP = new Set(t.stop.split(" "));
  const chat = useSheet();
  const { show, hide, setOpen, open, panelRef } = chat;
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [chips, setChips] = useState<Chip[]>([]);
  const [typing, setTyping] = useState(false);
  const [fabOn, setFabOn] = useState(false);
  const [q, setQ] = useState("");
  const started = useRef(false);
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const add = useCallback((who: Msg["who"], body: ReactNode) => {
    setMsgs((m) => [...m, { id: nextId.current++, who, body }]);
  }, []);

  const bot = useCallback(
    (body: ReactNode, then?: () => void) => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      setChips([]);
      setTyping(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => {
          setTyping(false);
          add("bot", body);
          then?.();
        },
        reduce ? 0 : 550,
      );
    },
    [add],
  );

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router, setOpen],
  );

  // Las funciones se referencian entre sí; se definen dentro de un objeto estable por render.
  const flow = {
    topics() {
      setChips(
        FAQ.map((x) => ({
          label: x.topic,
          run: () => {
            add("me", x.topic);
            bot(t.topicIntro(x.topic), () => flow.questions(x));
          },
        })),
      );
    },
    questions(x: FaqTopic) {
      setChips([
        ...x.items.map((it) => ({ label: it.q, run: () => flow.answer(it) })),
        { label: t.otherTopic, alt: true, run: () => bot(t.whichTopic, flow.topics) },
      ]);
    },
    answer(it: FaqItem) {
      add("me", it.q);
      const body =
        it.answer === null ? (
          <>
            {d.faq.pending}
            <br />
            <span className="tag tag-pend">{d.faq.pendingTag}</span>
          </>
        ) : (
          <>
            {it.answer}
            {it.list && (
              <ul>
                {it.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </>
        );
      bot(body, () => flow.after(it.next));
    },
    after(next?: FaqItem["next"]) {
      const o: Chip[] = [];
      if (next === "jobs") o.push({ label: t.seeJobs, run: () => go(path(lang, "jobs")) });
      o.push({ label: d.nav.cta, run: () => go(path(lang, "contact")) });
      o.push({ label: t.otherQ, alt: true, run: () => bot(t.whichTopicShort, flow.topics) });
      o.push({
        label: t.human,
        alt: true,
        run: () => {
          add("me", t.human);
          bot(
            <>
              {t.humanPre} <b>{SITE.phone}</b> {t.humanMid} <b>{SITE.email}</b>
              {t.humanPost}
            </>,
            () => setChips([{ label: t.otherQ, alt: true, run: () => bot(t.whichTopicShort, flow.topics) }]),
          );
        },
      });
      setChips(o);
    },
  };
  const flowRef = useRef(flow);
  useEffect(() => {
    flowRef.current = flow;
  });

  const openChat = useCallback(() => {
    show();
    if (!started.current) {
      started.current = true;
      add("bot", t.hello);
      flowRef.current.topics();
    }
  }, [show, add, t.hello]);

  useEffect(() => {
    const h = () => openChat();
    window.addEventListener(OPEN_FAQ_EVENT, h);
    return () => window.removeEventListener(OPEN_FAQ_EVENT, h);
  }, [openChat]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Mantiene visible el último mensaje.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, chips, typing]);

  // En el inicio, el botón aparece después del primer bloque.
  useEffect(() => {
    const update = () => setFabOn(pathname !== path(lang, "home") || window.scrollY > window.innerHeight * 0.5);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname, lang]);

  function onAsk(e: React.FormEvent) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    setQ("");
    add("me", v);
    const words = norm(v)
      .split(" ")
      .filter((w) => w.length > 2 && !STOP.has(w));
    const scored = ALL.map((it) => {
      const t = norm(`${it.q} ${it.answer ?? ""} ${(it.list ?? []).join(" ")}`);
      return [it, words.reduce((n, w) => n + (t.includes(w.slice(0, 5)) ? 1 : 0), 0)] as const;
    })
      .filter(([, n]) => n > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    if (scored.length) {
      bot(t.related, () =>
        setChips([
          ...scored.map(([it]) => ({ label: it.q, run: () => flowRef.current.answer(it) })),
          { label: t.none, alt: true, run: () => flowRef.current.after() },
        ]),
      );
    } else {
      bot(t.notFound, () =>
        flowRef.current.topics(),
      );
    }
  }

  return (
    <>
      <button className={`${s.fab} ${fabOn ? s.on : ""}`} type="button" onClick={openChat}>
        <Bubble />
        {t.fab}
      </button>

      <div
        className={`${sheet.sheet} ${s.chatSheet}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chatT"
        hidden={!open}
      >
        <div className={`${sheet.panel} ${s.chatPanel}`} ref={panelRef}>
          <div className={sheet.head}>
            <img src={asset("/media/iso.png")} alt="" width={36} height={34} />
            <div>
              <b id="chatT">{t.title}</b>
              <small>{t.subtitle}</small>
            </div>
            <button className={sheet.x} type="button" onClick={hide} aria-label={t.close}>
              <Close />
            </button>
          </div>
          <div className={s.log} ref={logRef} role="log" aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={`${s.msg} ${m.who === "bot" ? s.bot : s.me}`}>
                {m.body}
              </div>
            ))}
            {typing && (
              <div className={s.typing} aria-label={t.typing}>
                <i />
                <i />
                <i />
              </div>
            )}
            {chips.length > 0 && (
              <div className={s.chips}>
                {chips.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    className={`${s.chip} ${c.alt ? s.alt : ""}`}
                    onClick={() => {
                      setChips([]);
                      c.run();
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form className={s.ask} onSubmit={onAsk}>
            <label htmlFor="faq-q" className="sr-only">
              {t.ask}
            </label>
            <input
              id="faq-q"
              data-autofocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.ask}
              autoComplete="off"
            />
            <button type="submit" aria-label={t.send}>
              <Arrow size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
