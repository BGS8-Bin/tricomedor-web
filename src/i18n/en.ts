import type { Dict } from "./es";

// Traducción al inglés de los textos del sitio (pendiente de revisión por TriComedor).
// Debe tener exactamente la misma forma que es.ts: TypeScript marca lo que falte.

export const en: Dict = {
  htmlLang: "en",
  meta: {
    title: "TriComedor | Industrial cafeteria services in Torreón and La Laguna",
    description:
      "Industrial cafeteria, corporate cafeteria and food services for companies and institutions in Torreón and the La Laguna metropolitan area, Mexico.",
  },
  hours: "Monday to Friday, 9:00 a.m. to 6:00 p.m.",

  nav: {
    services: "Services",
    gallery: "Gallery",
    faq: "FAQ",
    jobs: "Careers",
    contact: "Contact",
    home: "Home",
    cta: "Request a proposal",
    menu: "Menu",
    closeMenu: "Close menu",
    main: "Main",
    homeAria: "TriComedor, go to home page",
    switchLabel: "ES",
    switchAria: "Ver esta página en español",
  },

  footer: {
    contact: "Contact",
    offices: "Offices",
    site: "Site",
    privacy: "Privacy notice",
    preview: "Review preview: forms do not send yet; photos and logos subject to authorization.",
  },

  cookies: {
    region: "Cookie preferences",
    text: "We use third-party cookies (Google Maps) only if you accept them. See our",
    link: "privacy notice",
    reject: "Reject",
    accept: "Accept",
    prefs: "Cookie preferences",
  },

  map: {
    title: "Map",
    load: "Load map",
    note: "When the map loads, Google may use cookies.",
    hl: "en",
    directions: "Get directions",
  },

  video: { pause: "Pause video", play: "Play video" },

  options: {
    diners: ["Fewer than 50", "50 to 150", "150 to 500", "More than 500"],
    frequency: ["Daily", "A few days a week", "Events"],
    cities: ["Torreón", "Gómez Palacio", "Lerdo", "Other"],
  },

  quick: { diners: "Number of diners", frequency: "Frequency", city: "City", go: "Continue" },

  form: {
    nameCompany: "Name and company",
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    diners: "Number of diners",
    frequency: "Service frequency",
    city: "City",
    comments: "Comments",
    acceptPre: "I accept the",
    acceptLink: "privacy notice",
    send: "Send request",
    previewNote:
      "Preview: this form does not send yet. On the final site, your request will reach the email address designated by TriComedor and you will see a confirmation.",
    okNote: "We received your request. We will contact you during business hours.",
  },

  jobs: {
    list: [
      { title: "Line cook", meta: "Torreón · Full time", example: true },
      { title: "Kitchen assistant", meta: "Torreón · Full time", example: true },
      { title: "Cafeteria supervisor", meta: "Torreón · Morning shift", example: true },
    ],
    example: "Example",
    apply: "Apply →",
    formTitle: "Submit application",
    position: "Position",
    general: "General application",
    cv: (mb: number) => `CV in PDF (max. ${mb} MB)`,
    errName: "Please enter your full name.",
    errEmail: "Please enter a valid email.",
    errPhone: "Please enter a contact phone number.",
    errNoCv: "Please attach your CV in PDF.",
    errSize: (mb: number) => `The file is larger than ${mb} MB.`,
    errPdf: "The file is not a valid PDF.",
    errPrivacy: "Please accept the privacy notice to continue.",
    previewNote:
      "Preview: your CV was checked on your device but is not sent yet. On the final site it will arrive as an attachment to the Human Resources email, without being stored on the server.",
    okNote: "We received your application. Human Resources will contact you.",
  },

  gallery: {
    photos: [
      { alt: "Chilaquiles with cheese in a serving-line tray", cap: "Breakfast" },
      { alt: "Baked zucchini with jalapeño", cap: "Side dish" },
      { alt: "Tray of cut fruit", cap: "Fruit of the day" },
      { alt: "Fresh fruit water dispenser", cap: "Fresh fruit waters" },
      { alt: "TriComedor cook wearing a hairnet and face mask at the serving line", cap: "Serving line" },
    ],
    enlarge: "Enlarge",
    viewer: "Enlarged photo",
    close: "Close photo",
    prev: "Previous",
    next: "Next",
  },

  services: [
    {
      icon: "cutlery",
      title: "Industrial cafeterias",
      short: "For plants and factories",
      detail:
        "We design, implement and manage your plant's industrial cafeteria, with solutions tailored to your capacity, schedules, budget and operating needs.",
    },
    {
      icon: "cup",
      title: "Institutional and corporate cafeterias",
      short: "Companies, hospitals, schools and offices",
      detail:
        "We develop and operate cafeterias tailored to the needs of companies, hospitals, schools, offices and convention centers, offering quality products and professional service.",
    },
    {
      icon: "cloche",
      title: "Executive services and corporate catering",
      short: "Meetings, board meetings and events",
      detail:
        "We offer specialized food solutions for business meetings, board meetings, corporate events and special occasions, with close attention to presentation, quality and punctuality.",
    },
    {
      icon: "calendar",
      title: "Complementary services and special events",
      short: "Special shifts and large-scale events",
      detail:
        "We complement our food services with flexible options for extraordinary needs, special shifts, large-scale events and team-building activities.",
    },
    {
      icon: "apple",
      title: "Corporate nutrition and wellness",
      short: "Food for your staff's well-being",
      detail:
        "We develop food solutions focused on employee well-being, taking into account each workforce's characteristics, nutritional needs and working conditions.",
    },
    {
      icon: "wrench",
      title: "Industrial infrastructure and equipment",
      short: "Implementation, expansion and modernization",
      detail:
        "We provide infrastructure and equipment solutions to implement, expand and modernize industrial cafeterias, considering each project's technical, operational and financial needs.",
    },
  ],

  home: {
    heroAria: "Introduction",
    headline: "Industrial cafeteria services for companies in La Laguna.",
    sub: "Quality, food safety and efficiency in every service.",
    ctaServices: "Explore our services",
    trackEyebrow: "Our track record",
    trackTitle: "A track record built on trust.",
    clients: "Clients",
    pillars: [
      { t: "Business strength", i: "columns" },
      { t: "Operational excellence", i: "star" },
      { t: "Trust and food safety", i: "shield" },
    ],
    motto: "We feed the people who drive great companies.",
    servicesTitle: "Services",
    allServices: "View all services",
    safetyEyebrow: "Our commitment",
    safetyTitle: "Food safety is not an add-on. It is part of how we operate.",
    practicesAria: "Food safety practices",
    practices: [
      "Good Manufacturing Practices",
      "Temperature control",
      "Allergen management",
      "Supplier evaluation",
      "Food traceability",
      "Ongoing training",
      "Cleaning and sanitation",
      "Food safety management system",
    ],
    iso: "Food Safety Management System in the implementation and certification process.",
    safetyImgAlt: "TriComedor cook wearing a hairnet and face mask at the serving line",
    valueEyebrow: "Our value proposition",
    valueTitle: "Much more than an industrial cafeteria.",
    value: [
      { i: "shield", t: "Food safety", d: "Processes designed to prevent risks and protect the health of our diners." },
      { i: "chart", t: "Administrative strength", d: "Financial planning, cost control and efficient resource management." },
      { i: "plant", t: "Operational capacity", d: "Organization, infrastructure and staff to run high-volume operations." },
      { i: "doc", t: "Regulatory compliance", d: "Commitment to tax, labor, health and contractual obligations." },
      { i: "chef", t: "Culinary expertise", d: "Technical know-how in food preparation and menu development." },
      { i: "person", t: "Personalized service", d: "Solutions designed around each client's specific needs." },
      { i: "cycle", t: "Continuous improvement", d: "Performance evaluation, KPI tracking and process optimization." },
      { i: "team", t: "Human capital", d: "Recruitment, training and supervision of the staff behind every operation." },
    ],
    stepsTitle: "From planning to operation.",
    steps: [
      { t: "Needs assessment", d: "Diners, shifts, facilities and budget." },
      { t: "Solution design", d: "Menus, staff, infrastructure and service model." },
      { t: "Technical and financial proposal", d: "Clear scope and terms, tailored to you." },
      { t: "Implementation", d: "Equipment, staffing, training and supplies." },
      { t: "Service launch", d: "A supervised opening to the agreed standards." },
      { t: "Follow-up and continuous improvement", d: "KPIs, satisfaction and quality, always improving." },
    ],
    visitCta: "Schedule a visit",
    expEyebrow: "Experience in action",
    expTitle: "Large operations. Great responsibility.",
    expLink: "See our experience",
    ctaEyebrow: "Let's build your next project together",
    ctaTitle: "Your company deserves a food service that matches the scale of its operations.",
    locationAria: "Location",
    visitTitle: "Visit us",
  },

  servicesPage: {
    metaTitle: "Industrial cafeteria and corporate food services",
    metaDesc:
      "Industrial cafeterias, institutional cafeterias, corporate catering, events, nutrition and equipment for companies in Torreón and La Laguna.",
    title: "Services",
    intro: "Comprehensive solutions for companies and institutions in Torreón and La Laguna.",
    statement: "Large operations require great solutions.",
  },

  galleryPage: {
    metaTitle: "Gallery",
    metaDesc: "Photos of TriComedor's operations: industrial cafeterias, serving lines and food.",
    title: "Gallery",
    intro: "From day-to-day industrial cafeteria operations to large-scale corporate events.",
    statement: "Large operations. Great responsibility.",
  },

  contactPage: {
    metaTitle: "Request a quote for industrial cafeteria services in Torreón",
    metaDesc: "Request a proposal for industrial cafeteria or corporate cafeteria services for your company in La Laguna.",
    title: "Request a proposal",
    statement: "Your company deserves a food service that matches the scale of its operations.",
    intro: "Tell us about your operation. We respond Monday to Friday, 9:00 a.m. to 6:00 p.m.",
    phone: "Phone",
    email: "Email",
    offices: "Offices",
  },

  jobsPage: {
    metaTitle: "Careers",
    metaDesc: "Work with TriComedor: kitchen and service positions in cafeterias across La Laguna.",
    title: "Work with us",
    intro: "We are looking for kitchen and service staff for cafeterias in La Laguna.",
  },

  faqPage: {
    metaTitle: "Frequently asked questions",
    metaDesc: "Answers about TriComedor's industrial cafeteria service: hiring us, food safety, coverage and careers.",
    title: "Frequently asked questions",
    intro: "Quick answers about our service.",
    chatCta: "Prefer to ask directly? Type your question and we will show you the answer.",
    openChat: "Open the FAQ assistant",
  },

  faq: {
    pending: "TriComedor will confirm this answer before the site is published.",
    pendingTag: "To be confirmed",
    offer: "We offer:",
    topics: {
      service: "Service",
      hiring: "Getting started",
      safety: "Food safety",
      location: "Location and hours",
      jobs: "Careers",
    },
    q: {
      who: "What kinds of companies do you serve?",
      whoA: "Industrial plants, hospitals, schools, offices and convention centers in Torreón and La Laguna.",
      what: "What services do you offer?",
      min: "What is the minimum number of diners you serve?",
      onsite: "Do you cook on site or deliver the food?",
      diets: "Can you adapt menus to special diets?",
      dietsA: "We offer nutrition advice and personalized plans. The details are reviewed for each operation.",
      how: "How do I request a proposal?",
      howA: (phone: string, email: string) => `Fill out the proposal form, call ${phone} or write to ${email}.`,
      visit: "Do you make a site visit first?",
      equip: "Do you provide equipment and furniture?",
      equipA: "Yes. We offer food-grade equipment and furniture for lease, financing or purchase.",
      start: "How long does it take to start the service?",
      hygiene: "What hygiene practices do you follow?",
      hygieneA:
        "We apply FIFO (first in, first out) and cross-contamination control with separate areas and utensils.",
      staff: "Is your staff trained?",
      staffA: "Yes. We train our staff in food handling and customer service.",
      cert: "Do you have certifications?",
      certA:
        "We are currently implementing our Food Safety Management System under ISO 22000 and working toward its certification.",
      cities: "Which cities do you serve?",
      citiesA: "Torreón and the La Laguna metropolitan area.",
      hours: "What are your office hours?",
      hoursA: (hours: string, phone: string) => `${hours}. Phone ${phone}.`,
      where: "Where are your offices?",
      apply: "How do I apply for a position?",
      applyA: "Go to Careers, choose the position and attach your CV in PDF. Human Resources receives it directly.",
      cvAny: "Can I send my CV if there are no openings?",
    },
  },

  chat: {
    fab: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Automatic answers from TriComedor",
    close: "Close questions",
    typing: "Typing",
    ask: "Type your question",
    send: "Send question",
    hello: "Hello. Choose a topic or type your question and we will show you the answer.",
    topicIntro: (topic: string) => `These are the most common questions about ${topic.toLowerCase()}:`,
    otherTopic: "Another topic",
    whichTopic: "Which topic do you have questions about?",
    whichTopicShort: "Which topic?",
    seeJobs: "See openings",
    otherQ: "Another question",
    human: "Talk to a person",
    humanPre: "Of course. Call",
    humanMid: "or write to",
    humanPost: ", Monday to Friday, 9:00 a.m. to 6:00 p.m.",
    related: "I found these related questions:",
    none: "None of these",
    notFound: "I could not find an answer for that. Choose a topic or talk to our team.",
    stop: "what how which where when the a an and or in on of to for with my me is are do does you your can there have has",
  },
};
