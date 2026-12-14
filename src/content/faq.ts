import { SITE } from "@/lib/site";
import { SERVICES } from "./services";

/** Respuestas fijas (sin IA). `answer: null` = pendiente de confirmar por TriComedor. */
export type FaqItem = { q: string; answer: string | null; list?: string[]; next?: "vacantes" };
export type FaqTopic = { topic: string; items: FaqItem[] };

export const FAQ: FaqTopic[] = [
  {
    topic: "Servicio",
    items: [
      {
        q: "¿Qué tipo de empresas atienden?",
        answer:
          "Plantas industriales, hospitales, escuelas, oficinas y centros de convenciones en Torreón y La Laguna.",
      },
      {
        q: "¿Qué servicios ofrecen?",
        answer: "Ofrecemos:",
        list: SERVICES.map((s) => s.title),
      },
      { q: "¿Desde cuántos comensales dan servicio?", answer: null },
      { q: "¿Cocinan en sitio o llevan los alimentos?", answer: null },
      {
        q: "¿Pueden adaptar menús a dietas especiales?",
        answer:
          "Contamos con asesoría de nutrición y planes personalizados. Los detalles se revisan para cada operación.",
      },
    ],
  },
  {
    topic: "Contratación",
    items: [
      {
        q: "¿Cómo solicito una propuesta?",
        answer: `Llene el formulario de propuesta, llame al ${SITE.phone} o escriba a ${SITE.email}.`,
      },
      { q: "¿Hacen una visita previa?", answer: null },
      {
        q: "¿Proporcionan el equipo y mobiliario?",
        answer:
          "Sí. Ofrecemos equipo y mobiliario de grado alimenticio en arrendamiento, financiamiento o venta.",
      },
      { q: "¿Cuánto tarda el arranque del servicio?", answer: null },
    ],
  },
  {
    topic: "Inocuidad",
    items: [
      {
        q: "¿Qué prácticas de higiene aplican?",
        answer:
          "Aplicamos PEPS (lo primero que entra es lo primero que se usa) y control de contaminación cruzada con áreas y utensilios separados.",
      },
      {
        q: "¿Su personal está capacitado?",
        answer: "Sí. Capacitamos al personal en manejo de alimentos y servicio al cliente.",
      },
      {
        q: "¿Cuentan con certificaciones?",
        answer:
          "Actualmente trabajamos en la implementación y certificación de nuestro Sistema de Gestión de Seguridad Alimentaria conforme a ISO 22000.",
      },
    ],
  },
  {
    topic: "Ubicación y horario",
    items: [
      { q: "¿En qué ciudades dan servicio?", answer: "En Torreón y el área metropolitana de La Laguna." },
      { q: "¿Cuál es su horario de atención?", answer: `${SITE.hours}. Teléfono ${SITE.phone}.` },
      { q: "¿Dónde están sus oficinas?", answer: SITE.address.oneLine },
    ],
  },
  {
    topic: "Empleo",
    items: [
      {
        q: "¿Cómo aplico a una vacante?",
        answer:
          "Entre a Vacantes, elija el puesto y adjunte su CV en PDF. Recursos Humanos lo recibe directamente.",
        next: "vacantes",
      },
      { q: "¿Puedo enviar mi CV si no hay vacantes?", answer: null },
    ],
  },
];

export const PENDING_TEXT = "Esta respuesta la confirmará TriComedor antes de publicar el sitio.";
