/** Vacantes de ejemplo para la vista previa. En producción se administran desde Keystatic. */
export type Job = { title: string; meta: string; example: boolean };

export const JOBS: Job[] = [
  { title: "Cocinero(a) de línea", meta: "Torreón · Tiempo completo", example: true },
  { title: "Auxiliar de cocina", meta: "Torreón · Tiempo completo", example: true },
  { title: "Supervisor(a) de comedor", meta: "Torreón · Turno matutino", example: true },
];

/** Logotipos mostrados en la vista previa: sujetos a autorización de cada empresa. */
export const CLIENTS = [
  { src: "/media/logo-lala.png", alt: "Lala" },
  { src: "/media/logo-setylsa.png", alt: "Setylsa" },
  { src: "/media/logo-cct.png", alt: "CCT" },
  { src: "/media/logo-bni.png", alt: "BNI México" },
  { src: "/media/logo-colegio.png", alt: "Colegio" },
  { src: "/media/logo-altozano.png", alt: "Altozano La Nueva Laguna" },
];
