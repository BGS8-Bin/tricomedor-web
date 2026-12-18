import type { IconName } from "@/components/home/LineIcons";

// Textos del sitio en español. Los textos de servicios, propuesta de valor, inocuidad y pasos
// son los entregados por TriComedor (revisión de diciembre de 2026). No editar sin indicación del cliente.

export const es = {
  htmlLang: "es-MX",
  meta: {
    title: "TriComedor | Servicio de comedor industrial en Torreón y La Laguna",
    description:
      "Servicio de comedor industrial, cafeterías y alimentación para empresas e instituciones en Torreón y el área metropolitana de La Laguna.",
  },
  hours: "Lunes a viernes, de 9:00 a 18:00",

  nav: {
    services: "Servicios",
    gallery: "Galería",
    faq: "Preguntas frecuentes",
    jobs: "Vacantes",
    contact: "Contacto",
    home: "Inicio",
    cta: "Solicitar propuesta",
    menu: "Menú",
    closeMenu: "Cerrar menú",
    main: "Principal",
    homeAria: "TriComedor, ir al inicio",
    switchLabel: "EN",
    switchAria: "View this page in English",
  },

  footer: {
    contact: "Contacto",
    offices: "Oficinas",
    site: "Sitio",
    privacy: "Aviso de privacidad",
    preview: "Vista previa para revisión: los formularios aún no envían; fotos y logotipos sujetos a autorización.",
  },

  cookies: {
    region: "Preferencias de cookies",
    text: "Usamos cookies de terceros (Google Maps) solo si usted lo acepta. Consulte el",
    link: "aviso de privacidad",
    reject: "Rechazar",
    accept: "Aceptar",
    prefs: "Preferencias de cookies",
  },

  map: {
    title: "Mapa",
    load: "Cargar mapa",
    note: "Al cargar el mapa, Google puede usar cookies.",
    hl: "es",
    directions: "Cómo llegar",
  },

  video: { pause: "Pausar video", play: "Reproducir video" },

  options: {
    diners: ["Menos de 50", "50 a 150", "150 a 500", "Más de 500"],
    frequency: ["Diario", "Algunos días a la semana", "Eventos"],
    cities: ["Torreón", "Gómez Palacio", "Lerdo", "Otra"],
  },

  quick: { diners: "Número de comensales", frequency: "Frecuencia", city: "Ciudad", go: "Continuar" },

  form: {
    nameCompany: "Nombre y empresa",
    fullName: "Nombre completo",
    email: "Correo electrónico",
    phone: "Teléfono",
    diners: "Número de comensales",
    frequency: "Frecuencia del servicio",
    city: "Ciudad",
    comments: "Comentarios",
    acceptPre: "Acepto el",
    acceptLink: "aviso de privacidad",
    send: "Enviar solicitud",
    previewNote:
      "Vista previa: este formulario todavía no envía. En el sitio final la solicitud llegará al correo que TriComedor designe y se mostrará una confirmación.",
    okNote: "Recibimos su solicitud. Le contactaremos en horario de oficina.",
  },

  jobs: {
    list: [
      { title: "Cocinero(a) de línea", meta: "Torreón · Tiempo completo", example: true },
      { title: "Auxiliar de cocina", meta: "Torreón · Tiempo completo", example: true },
      { title: "Supervisor(a) de comedor", meta: "Torreón · Turno matutino", example: true },
    ],
    example: "Ejemplo",
    apply: "Postularme →",
    formTitle: "Enviar solicitud",
    position: "Vacante",
    general: "Solicitud general",
    cv: (mb: number) => `CV en PDF (máximo ${mb} MB)`,
    errName: "Escriba su nombre completo.",
    errEmail: "Escriba un correo válido.",
    errPhone: "Escriba un teléfono de contacto.",
    errNoCv: "Adjunte su CV en PDF.",
    errSize: (mb: number) => `El archivo pesa más de ${mb} MB.`,
    errPdf: "El archivo no es un PDF válido.",
    errPrivacy: "Acepte el aviso de privacidad para continuar.",
    previewNote:
      "Vista previa: el CV se validó en su dispositivo, pero aún no se envía. En el sitio final llegará como adjunto al correo de Recursos Humanos, sin guardarse en el servidor.",
    okNote: "Recibimos su solicitud. Recursos Humanos se pondrá en contacto con usted.",
  },

  gallery: {
    photos: [
      { alt: "Chilaquiles con queso en charola de la línea de servicio", cap: "Desayuno" },
      { alt: "Calabacitas gratinadas con jalapeño", cap: "Guarnición" },
      { alt: "Charola de fruta picada", cap: "Fruta del día" },
      { alt: "Dispensador de aguas frescas", cap: "Aguas frescas" },
      { alt: "Cocinera de TriComedor con cofia y cubrebocas en la línea de servicio", cap: "Línea de servicio" },
    ],
    enlarge: "Ampliar",
    viewer: "Foto ampliada",
    close: "Cerrar foto",
    prev: "Anterior",
    next: "Siguiente",
  },

  services: [
    {
      icon: "cutlery" as IconName,
      title: "Comedores industriales",
      short: "Para plantas y fábricas",
      detail:
        "Diseñamos, implementamos y administramos comedores industriales de su planta; ofreciendo soluciones adaptadas a su capacidad, horarios, presupuesto y necesidades operativas.",
    },
    {
      icon: "cup" as IconName,
      title: "Cafeterías institucionales y corporativas",
      short: "Empresas, hospitales, escuelas y oficinas",
      detail:
        "Desarrollamos y operamos cafeterías adaptadas a las necesidades de empresas, hospitales, instituciones educativas, oficinas y centros de convenciones, ofreciendo productos de calidad y una atención profesional.",
    },
    {
      icon: "cloche" as IconName,
      title: "Servicios ejecutivos y catering corporativo",
      short: "Reuniones, juntas directivas y eventos",
      detail:
        "Ofrecemos soluciones gastronómicas especializadas para reuniones de trabajo, juntas directivas, eventos empresariales y ocasiones especiales, cuidando la presentación, calidad y puntualidad de cada servicio.",
    },
    {
      icon: "calendar" as IconName,
      title: "Servicios complementarios y eventos especiales",
      short: "Jornadas especiales y eventos masivos",
      detail:
        "Complementamos nuestros servicios de alimentación con alternativas flexibles para atender necesidades extraordinarias, jornadas especiales, eventos masivos y actividades de integración empresarial.",
    },
    {
      icon: "apple" as IconName,
      title: "Nutrición y bienestar corporativo",
      short: "Alimentación para el bienestar de su personal",
      detail:
        "Desarrollamos soluciones de alimentación orientadas al bienestar de los colaboradores, considerando las características de cada población laboral, sus necesidades nutricionales y las condiciones de su jornada de trabajo.",
    },
    {
      icon: "wrench" as IconName,
      title: "Infraestructura y equipamiento industrial",
      short: "Implementación, ampliación y modernización",
      detail:
        "Ofrecemos soluciones de infraestructura y equipamiento para la implementación, ampliación y modernización de comedores industriales, considerando las necesidades técnicas, operativas y financieras de cada proyecto.",
    },
  ],

  home: {
    heroAria: "Presentación",
    headline: "Servicio de comedor industrial para empresas en La Laguna.",
    sub: "Calidad, inocuidad y eficiencia en cada servicio.",
    ctaServices: "Conozca nuestros servicios",
    trackEyebrow: "Nuestra trayectoria",
    trackTitle: "Una trayectoria construida sobre la confianza.",
    clients: "Clientes",
    pillars: [
      { t: "Solidez empresarial", i: "columns" as IconName },
      { t: "Excelencia operativa", i: "star" as IconName },
      { t: "Confianza e inocuidad", i: "shield" as IconName },
    ],
    motto: "Alimentamos a las personas que impulsan grandes empresas.",
    servicesTitle: "Servicios",
    allServices: "Ver todos los servicios",
    safetyEyebrow: "Nuestro compromiso",
    safetyTitle: "La inocuidad no es un complemento. Es parte de nuestra operación.",
    practicesAria: "Prácticas de inocuidad",
    practices: [
      "Buenas Prácticas de Manufactura",
      "Control de temperaturas",
      "Gestión de alérgenos",
      "Evaluación de proveedores",
      "Trazabilidad de alimentos",
      "Capacitación continua",
      "Limpieza y desinfección",
      "Sistema de gestión de inocuidad alimentaria",
    ],
    iso: "Sistema de Gestión de Seguridad Alimentaria en implementación y certificación.",
    safetyImgAlt: "Cocinera de TriComedor con cofia y cubrebocas en la línea de servicio",
    valueEyebrow: "Nuestra propuesta de valor",
    valueTitle: "Mucho más que un comedor industrial.",
    value: [
      { i: "shield" as IconName, t: "Inocuidad alimentaria", d: "Procesos orientados a prevenir riesgos y proteger la salud de nuestros comensales." },
      { i: "chart" as IconName, t: "Solidez administrativa", d: "Planeación financiera, control de costos y gestión eficiente de los recursos." },
      { i: "plant" as IconName, t: "Capacidad operativa", d: "Organización, infraestructura y personal para atender operaciones de gran volumen." },
      { i: "doc" as IconName, t: "Cumplimiento normativo", d: "Compromiso con las obligaciones fiscales, laborales, sanitarias y contractuales." },
      { i: "chef" as IconName, t: "Experiencia gastronómica", d: "Conocimiento técnico en preparación de alimentos y desarrollo de menús." },
      { i: "person" as IconName, t: "Atención personalizada", d: "Soluciones diseñadas conforme a las necesidades específicas de cada cliente." },
      { i: "cycle" as IconName, t: "Mejora continua", d: "Evaluación del desempeño, seguimiento de indicadores y optimización de procesos." },
      { i: "team" as IconName, t: "Capital humano", d: "Selección, capacitación y supervisión del personal responsable de cada operación." },
    ],
    stepsTitle: "De la planeación a la operación.",
    // Descripción reducida a una línea (pendiente de aprobación del cliente).
    steps: [
      { t: "Diagnóstico de necesidades", d: "Comensales, turnos, instalaciones y presupuesto." },
      { t: "Diseño de la solución", d: "Menús, personal, infraestructura y modelo de servicio." },
      { t: "Propuesta técnica y económica", d: "Alcances y condiciones claras, a su medida." },
      { t: "Implementación", d: "Equipamiento, personal, capacitación y abasto." },
      { t: "Inicio de operaciones", d: "Apertura supervisada con los estándares acordados." },
      { t: "Seguimiento y mejora continua", d: "Indicadores, satisfacción y calidad en mejora constante." },
    ],
    visitCta: "Agendar una visita",
    expEyebrow: "Experiencia en acción",
    expTitle: "Grandes operaciones. Grandes responsabilidades.",
    expLink: "Conozca nuestra experiencia",
    ctaEyebrow: "Construyamos juntos su próximo proyecto",
    ctaTitle: "Su empresa merece un servicio de alimentación a la altura de sus operaciones.",
    locationAria: "Ubicación",
    visitTitle: "Visítenos",
  },

  servicesPage: {
    metaTitle: "Servicios de comedor industrial y cafeterías",
    metaDesc:
      "Comedores industriales, cafeterías institucionales, catering corporativo, eventos, nutrición y equipamiento para empresas en Torreón y La Laguna.",
    title: "Servicios",
    intro: "Soluciones integrales para empresas e instituciones en Torreón y La Laguna.",
    statement: "Grandes operaciones requieren grandes soluciones.",
  },

  galleryPage: {
    metaTitle: "Galería",
    metaDesc: "Fotos de la operación de TriComedor: comedores industriales, línea de servicio y alimentos.",
    title: "Galería",
    intro: "Desde la operación diaria de comedores industriales hasta eventos empresariales de gran escala.",
    statement: "Grandes operaciones. Grandes responsabilidades.",
  },

  contactPage: {
    metaTitle: "Cotizar servicio de comedor industrial en Torreón",
    metaDesc: "Solicite una propuesta de servicio de comedor industrial o cafetería para su empresa en La Laguna.",
    title: "Solicitar propuesta",
    statement: "Su empresa merece un servicio de alimentación a la altura de sus operaciones.",
    intro: "Cuéntenos de su operación. Respondemos de lunes a viernes, de 9:00 a 18:00.",
    phone: "Teléfono",
    email: "Correo",
    offices: "Oficinas",
  },

  jobsPage: {
    metaTitle: "Vacantes",
    metaDesc: "Trabaje con TriComedor: vacantes de cocina y servicio en comedores de La Laguna.",
    title: "Trabaje con nosotros",
    intro: "Buscamos personas para cocina y servicio en comedores de La Laguna.",
  },

  faqPage: {
    metaTitle: "Preguntas frecuentes",
    metaDesc:
      "Respuestas sobre el servicio de comedor industrial de TriComedor: contratación, inocuidad, cobertura y empleo.",
    title: "Preguntas frecuentes",
    intro: "Respuestas rápidas sobre nuestro servicio.",
    chatCta: "¿Prefiere preguntar directamente? Escriba su duda y le mostramos la respuesta.",
    openChat: "Abrir asistente de preguntas",
  },

  faq: {
    pending: "Esta respuesta la confirmará TriComedor antes de publicar el sitio.",
    pendingTag: "Por confirmar",
    offer: "Ofrecemos:",
    topics: {
      service: "Servicio",
      hiring: "Contratación",
      safety: "Inocuidad",
      location: "Ubicación y horario",
      jobs: "Empleo",
    },
    q: {
      who: "¿Qué tipo de empresas atienden?",
      whoA: "Plantas industriales, hospitales, escuelas, oficinas y centros de convenciones en Torreón y La Laguna.",
      what: "¿Qué servicios ofrecen?",
      min: "¿Desde cuántos comensales dan servicio?",
      onsite: "¿Cocinan en sitio o llevan los alimentos?",
      diets: "¿Pueden adaptar menús a dietas especiales?",
      dietsA:
        "Contamos con asesoría de nutrición y planes personalizados. Los detalles se revisan para cada operación.",
      how: "¿Cómo solicito una propuesta?",
      howA: (phone: string, email: string) =>
        `Llene el formulario de propuesta, llame al ${phone} o escriba a ${email}.`,
      visit: "¿Hacen una visita previa?",
      equip: "¿Proporcionan el equipo y mobiliario?",
      equipA: "Sí. Ofrecemos equipo y mobiliario de grado alimenticio en arrendamiento, financiamiento o venta.",
      start: "¿Cuánto tarda el arranque del servicio?",
      hygiene: "¿Qué prácticas de higiene aplican?",
      hygieneA:
        "Aplicamos PEPS (lo primero que entra es lo primero que se usa) y control de contaminación cruzada con áreas y utensilios separados.",
      staff: "¿Su personal está capacitado?",
      staffA: "Sí. Capacitamos al personal en manejo de alimentos y servicio al cliente.",
      cert: "¿Cuentan con certificaciones?",
      certA:
        "Actualmente trabajamos en la implementación y certificación de nuestro Sistema de Gestión de Seguridad Alimentaria conforme a ISO 22000.",
      cities: "¿En qué ciudades dan servicio?",
      citiesA: "En Torreón y el área metropolitana de La Laguna.",
      hours: "¿Cuál es su horario de atención?",
      hoursA: (hours: string, phone: string) => `${hours}. Teléfono ${phone}.`,
      where: "¿Dónde están sus oficinas?",
      apply: "¿Cómo aplico a una vacante?",
      applyA: "Entre a Vacantes, elija el puesto y adjunte su CV en PDF. Recursos Humanos lo recibe directamente.",
      cvAny: "¿Puedo enviar mi CV si no hay vacantes?",
    },
  },

  chat: {
    fab: "Preguntas frecuentes",
    title: "Preguntas frecuentes",
    subtitle: "Respuestas automáticas de TriComedor",
    close: "Cerrar preguntas",
    typing: "Escribiendo",
    ask: "Escriba su pregunta",
    send: "Enviar pregunta",
    hello: "Hola. Elija un tema o escriba su pregunta y le mostramos la respuesta.",
    topicIntro: (topic: string) => `Estas son las preguntas más comunes sobre ${topic.toLowerCase()}:`,
    otherTopic: "Otro tema",
    whichTopic: "¿Sobre qué tema tiene dudas?",
    whichTopicShort: "¿Sobre qué tema?",
    seeJobs: "Ver vacantes",
    otherQ: "Otra pregunta",
    human: "Hablar con una persona",
    humanPre: "Con gusto. Llame al",
    humanMid: "o escriba a",
    humanPost: ", de lunes a viernes de 9:00 a 18:00.",
    related: "Encontré estas preguntas relacionadas:",
    none: "Ninguna de estas",
    notFound: "No encontré una respuesta para eso. Elija un tema o hable con nuestro equipo.",
    stop: "que como cual cuales donde cuando de del la las el los un una y o en a se su sus para por con mi me hay es son tienen dan hacen pueden puedo",
  },
};

export type Dict = typeof es;
