import type { IconName } from "@/components/home/LineIcons";

export type Service = { title: string; short: string; detail: string; icon: IconName };

// Textos entregados por TriComedor (revisión de diciembre de 2026).
export const SERVICES: Service[] = [
  {
    title: "Comedores industriales",
    icon: "cutlery",
    short: "Para plantas y fábricas",
    detail:
      "Diseñamos, implementamos y administramos comedores industriales de su planta; ofreciendo soluciones adaptadas a su capacidad, horarios, presupuesto y necesidades operativas.",
  },
  {
    title: "Cafeterías institucionales y corporativas",
    icon: "cup",
    short: "Empresas, hospitales, escuelas y oficinas",
    detail:
      "Desarrollamos y operamos cafeterías adaptadas a las necesidades de empresas, hospitales, instituciones educativas, oficinas y centros de convenciones, ofreciendo productos de calidad y una atención profesional.",
  },
  {
    title: "Servicios ejecutivos y catering corporativo",
    icon: "cloche",
    short: "Reuniones, juntas directivas y eventos",
    detail:
      "Ofrecemos soluciones gastronómicas especializadas para reuniones de trabajo, juntas directivas, eventos empresariales y ocasiones especiales, cuidando la presentación, calidad y puntualidad de cada servicio.",
  },
  {
    title: "Servicios complementarios y eventos especiales",
    icon: "calendar",
    short: "Jornadas especiales y eventos masivos",
    detail:
      "Complementamos nuestros servicios de alimentación con alternativas flexibles para atender necesidades extraordinarias, jornadas especiales, eventos masivos y actividades de integración empresarial.",
  },
  {
    title: "Nutrición y bienestar corporativo",
    icon: "apple",
    short: "Alimentación para el bienestar de su personal",
    detail:
      "Desarrollamos soluciones de alimentación orientadas al bienestar de los colaboradores, considerando las características de cada población laboral, sus necesidades nutricionales y las condiciones de su jornada de trabajo.",
  },
  {
    title: "Infraestructura y equipamiento industrial",
    icon: "wrench",
    short: "Implementación, ampliación y modernización",
    detail:
      "Ofrecemos soluciones de infraestructura y equipamiento para la implementación, ampliación y modernización de comedores industriales, considerando las necesidades técnicas, operativas y financieras de cada proyecto.",
  },
];
