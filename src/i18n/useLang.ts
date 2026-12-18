"use client";

import { usePathname } from "next/navigation";
import { langOf } from "./routes";

/** Idioma actual a partir de la ruta (/en/... = inglés). */
export const useLang = () => langOf(usePathname() ?? "/");
