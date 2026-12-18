import { en } from "./en";
import { es, type Dict } from "./es";
import type { Lang } from "./routes";

export type { Dict };
export const dict = (lang: Lang): Dict => (lang === "en" ? en : es);
