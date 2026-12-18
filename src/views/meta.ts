import type { Metadata } from "next";
import { alternates, type Lang, type RouteKey } from "@/i18n/routes";

/** Título, descripción y enlaces alternos de idioma (hreflang) de cada página. */
export const pageMeta = (key: RouteKey, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: alternates(key),
});

export type ViewProps = { lang: Lang };
