"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { Pause, Play } from "@/components/ui/Icons";
import { dict } from "@/i18n/dict";
import { useLang } from "@/i18n/useLang";
import s from "./Home.module.scss";

/** Video de fondo: silenciado y en bucle, con botón de pausa (WCAG 2.2.2). Sin autoplay si se reduce el movimiento. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const t = dict(useLang()).video;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const wide = matchMedia("(min-width:1024px)").matches;
    v.poster = asset(wide ? "/media/hero-wide-poster.jpg" : "/media/hero-poster.jpg");
    v.src = asset(wide ? "/media/hero-wide.mp4" : "/media/hero.mp4");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  }

  return (
    <>
      <video ref={ref} className={s.media} muted loop playsInline preload="metadata" aria-hidden="true" />
      <button
        className={`${s.pause} rv`}
        type="button"
        onClick={toggle}
        aria-label={playing ? t.pause : t.play}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </>
  );
}
