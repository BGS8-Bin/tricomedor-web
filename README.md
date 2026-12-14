# TriComedor: sitio web

Rediseño del sitio de TriComedor (comedor industrial, Torreón y La Laguna). Desarrollado por BGS Solutions.

**Estado: vista previa para revisión del cliente.** Los formularios validan los datos pero todavía no envían. Las fotos y los logotipos de clientes están sujetos a autorización. El sitio no se indexa (`noindex` y `robots.txt`).

## Stack

- Next.js (App Router) + TypeScript estricto
- SCSS + CSS Modules, sin librerías de UI
- Exportación estática (`output: "export"`) publicada en GitHub Pages

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # genera /out
```

## Estructura

```
src/
  app/           rutas: inicio, servicios, preguntas-frecuentes, vacantes, contacto, aviso-de-privacidad
  components/    layout (Header, Footer, Motion), home, forms, faq (chat guiado), ui
  content/       servicios, preguntas frecuentes, vacantes y opciones de formulario
  lib/site.ts    datos de contacto, navegación, bandera PREVIEW y asset() para el basePath
  styles/        mixins SCSS
public/media/    fotos, video y logotipos
```

## Preguntas frecuentes

El chat es un flujo guiado con respuestas fijas definidas en `src/content/faq.ts`. No usa IA ni APIs externas. Las preguntas con `answer: null` se muestran como "Por confirmar" y se excluyen del schema `FAQPage`.

## Despliegue de la vista previa

Cada push a `main` ejecuta `.github/workflows/pages.yml`, que corre lint, genera la exportación estática con el `basePath` del repositorio y la publica en GitHub Pages.

## Pendiente para producción

- Pasar a Vercel: quitar `output: "export"`, envío real de formularios con Server Actions + Zod + Resend, Vercel BotID y límite de frecuencia.
- Validación del PDF también en el servidor. El CV viaja solo como adjunto y no se almacena.
- Vacantes administrables con Keystatic.
- Actualizar secciones 06 y 09 del aviso de privacidad (mencionan Wix y analítica) y su fecha de entrada en vigor. Sitemap, schema `LocalBusiness`, redirecciones 301 desde las URLs de Wix.
- Cambiar `PREVIEW` a `false` en `src/lib/site.ts` al publicar en el dominio.
