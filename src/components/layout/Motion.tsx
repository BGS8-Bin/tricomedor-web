"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Movimiento del sitio, solo si hay JS y el usuario no pidió reducir movimiento:
 * - revela elementos marcados con .rv al entrar en pantalla;
 * - en el inicio, escala y oscurece cada bloque .blk cuando el siguiente lo cubre;
 * - barra de progreso de lectura bajo el encabezado.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("anim");

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    document.querySelectorAll("[data-io]").forEach((el) => io.observe(el));

    const hdr = document.querySelector("header");
    const prog = document.querySelector<HTMLElement>("[data-prog]");
    // Pila de secciones: los .blk se quedan fijos y se escalan cuando la siguiente sección (.blk o .flow) los cubre.
    const stack = [...document.querySelectorAll<HTMLElement>(".blk, .flow")];
    const blocks = stack.filter((el) => el.classList.contains("blk"));
    const shades = blocks.map((b) => {
      let sh = b.querySelector<HTMLElement>(":scope > .shade");
      if (!sh) {
        sh = document.createElement("i");
        sh.className = "shade";
        sh.setAttribute("aria-hidden", "true");
        b.appendChild(sh);
      }
      return sh;
    });

    const onScroll = () => {
      const max = root.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      const H = hdr?.getBoundingClientRect().bottom ?? 0;
      blocks.forEach((b, i) => {
        const n = stack[stack.indexOf(b) + 1];
        let p = 0;
        if (n) {
          const r = n.getBoundingClientRect();
          p = Math.min(1, Math.max(0, 1 - (r.top - H) / b.offsetHeight));
        }
        b.style.transform = p ? `scale(${(1 - 0.07 * p).toFixed(4)})` : "";
        shades[i].style.opacity = (p * 0.55).toFixed(3);
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();

    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
