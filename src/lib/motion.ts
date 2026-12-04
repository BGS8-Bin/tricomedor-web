import type { CSSProperties } from "react";

/** Retraso escalonado para elementos .rv: base + i * paso (segundos). */
export const delay = (i: number, base = 0.1, step = 0.07): CSSProperties =>
  ({ "--d": `${(base + i * step).toFixed(2)}s` }) as CSSProperties;
