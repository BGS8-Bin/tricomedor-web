import type { MetadataRoute } from "next";
import { PREVIEW } from "@/lib/site";

export const dynamic = "force-static";

/** Vista previa: bloquea a los buscadores. Al publicar en tricomedor.com se abre y se agrega el sitemap. */
export default function robots(): MetadataRoute.Robots {
  return PREVIEW ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", allow: "/" } };
}
