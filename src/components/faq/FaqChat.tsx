"use client";

import { useRouter, usePathname } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { FAQ, type FaqItem, type FaqTopic, PENDING_TEXT } from "@/content/faq";
import { asset, SITE } from "@/lib/site";
import { Bubble, Close, Arrow } from "@/components/ui/Icons";
import { useSheet } from "@/components/ui/useSheet";
import sheet from "@/components/ui/Sheet.module.scss";
import s from "./FaqChat.module.scss";

/** Evento global para abrir el chat desde cualquier botón del sitio. */
export const OPEN_FAQ_EVENT = "tc:open-faq";

type Msg = { id: number; who: "bot" | "me"; body: ReactNode };
type Chip = { label: string; alt?: boolean; run: () => void };

const ALL = FAQ.flatMap((t) => t.items);
const norm = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ");
const STOP = new Set(
  "que como cual cuales donde cuando de del la las el los un una y o en a se su sus para por con mi me hay es son tienen dan hacen pueden puedo".split(
    " ",
  ),
);

export function FaqChat() {
  const router = useRouter();
  const pathname = usePathname();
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
        FAQ.map((t) => ({
          label: t.topic,
          run: () => {
            add("me", t.topic);
            bot(`Estas son las preguntas más comunes sobre ${t.topic.toLowerCase()}:`, () => flow.questions(t));
          },
        })),
      );
    },
    questions(t: FaqTopic) {
      setChips([
        ...t.items.map((it) => ({ label: it.q, run: () => flow.answer(it) })),
        { label: "Otro tema", alt: true, run: () => bot("¿Sobre qué tema tiene dudas?", flow.topics) },
      ]);
    },
    answer(it: FaqItem) {
      add("me", it.q);
      const body =
        it.answer === null ? (
          <>
            {PENDING_TEXT}
            <br />
            <span className="tag tag-pend">Por confirmar</span>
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
      if (next === "vacantes") o.push({ label: "Ver vacantes", run: () => go("/vacantes/") });
      o.push({ label: "Solicitar propuesta", run: () => go("/contacto/") });
      o.push({ label: "Otra pregunta", alt: true, run: () => bot("¿Sobre qué tema?", flow.topics) });
      o.push({
        label: "Hablar con una persona",
        alt: true,
        run: () => {
          add("me", "Hablar con una persona");
          bot(
            <>
              Con gusto. Llame al <b>{SITE.phone}</b> o escriba a <b>{SITE.email}</b>, de lunes a viernes de 9:00 a
              18:00.
            </>,
            () => setChips([{ label: "Otra pregunta", alt: true, run: () => bot("¿Sobre qué tema?", flow.topics) }]),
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
      add("bot", "Hola. Elija un tema o escriba su pregunta y le mostramos la respuesta.");
      flowRef.current.topics();
    }
  }, [show, add]);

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
    const update = () => setFabOn(pathname !== "/" || window.scrollY > window.innerHeight * 0.5);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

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
      bot("Encontré estas preguntas relacionadas:", () =>
        setChips([
          ...scored.map(([it]) => ({ label: it.q, run: () => flowRef.current.answer(it) })),
          { label: "Ninguna de estas", alt: true, run: () => flowRef.current.after() },
        ]),
      );
    } else {
      bot("No encontré una respuesta para eso. Elija un tema o hable con nuestro equipo.", () =>
        flowRef.current.topics(),
      );
    }
  }

  return (
    <>
      <button className={`${s.fab} ${fabOn ? s.on : ""}`} type="button" onClick={openChat}>
        <Bubble />
        Preguntas frecuentes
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
              <b id="chatT">Preguntas frecuentes</b>
              <small>Respuestas automáticas de TriComedor</small>
            </div>
            <button className={sheet.x} type="button" onClick={hide} aria-label="Cerrar preguntas">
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
              <div className={s.typing} aria-label="Escribiendo">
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
              Escriba su pregunta
            </label>
            <input
              id="faq-q"
              data-autofocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Escriba su pregunta"
              autoComplete="off"
            />
            <button type="submit" aria-label="Enviar pregunta">
              <Arrow size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
