import type { NextConfig } from "next";

// Vista previa en GitHub Pages: exportación estática servida bajo /<repo>.
// El workflow define PAGES_BASE_PATH; en local queda vacío.
// Al pasar a Vercel (formularios con Server Actions) se quita `output: "export"`.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Dos layouts raíz (español e inglés): el 404 global no depende de ninguno.
  experimental: { globalNotFound: true },
};

export default nextConfig;
