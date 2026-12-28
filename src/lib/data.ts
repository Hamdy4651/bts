import solarProject from "@/assets/3.png";
import solarPanels from "@/assets/4.png";
import windProject from "@/assets/6.png";
import industrialPlant from "@/assets/WhatsApp Image 2026-11-16 at 7.18.13 PM (2).jpeg";
import machinery from "@/assets/WhatsApp Image 2026-11-16 at 7.18.13 PM (3).jpeg";
import siteTeam from "@/assets/WhatsApp Image 2026-11-16 at 7.18.12 PM (3).jpeg";
import businessTeam from "@/assets/WhatsApp Image 2026-11-16 at 7.11.51 PM.jpeg";

export type Bilingual = { de: string; en: string };

export type Service = {
  slug: string;
  icon: "sun" | "wind" | "factory" | "hardhat" | "languages";
  title: Bilingual;
  short: Bilingual;
  description: Bilingual;
  image: string;
  benefits: Bilingual[];
  features: Bilingual[];
  faqs: { q: Bilingual; a: Bilingual }[];
};

export type Project = {
  id: string;
  title: Bilingual;
  category: Bilingual;
  image: string;
  size?: "wide" | "tall" | "regular";
};

export type Faq = { id: string; q: Bilingual; a: Bilingual; category?: Bilingual };

export type About = {
  title: Bilingual;
  lead: Bilingual;
  body: Bilingual;
  why: Bilingual[];
  image: string;
};

const SERVICES: Service[] = [
  {
    slug: "solar-energy",
    icon: "sun",
    title: { de: "Solarenergie", en: "Solar energy" },
    short: {
      de: "Unterstützung für Solarprojekte – von der Planung bis zur Umsetzung.",
      en: "Support for solar projects, from planning through delivery.",
    },
    description: {
      de: "BTS unterstützt Solarenergieprojekte mit technischer Koordination, Projektbegleitung und praxisnaher Kommunikation zwischen allen Beteiligten.",
      en: "BTS supports solar energy projects with technical coordination, project guidance, and practical communication between everyone involved.",
    },
    image: solarPanels,
    benefits: [
      { de: "Klare Abstimmung im Projektteam", en: "Clear coordination across the project team" },
      { de: "Praxisorientierte Projektbegleitung", en: "Practical project support" },
      { de: "Kommunikation auf Deutsch und Englisch", en: "Communication in German and English" },
    ],
    features: [
      { de: "Unterstützung bei der Projektplanung", en: "Project planning support" },
      { de: "Abstimmung mit technischen Partnern", en: "Coordination with technical partners" },
      { de: "Begleitung vor Ort nach Absprache", en: "On-site support by arrangement" },
    ],
    faqs: [],
  },
  {
    slug: "renewable-energy",
    icon: "wind",
    title: { de: "Erneuerbare Energien", en: "Renewable energy" },
    short: {
      de: "Technische Unterstützung rund um Wind- und Solarenergie.",
      en: "Technical support across wind and solar energy projects.",
    },
    description: {
      de: "Wir unterstützen Projektteams im Bereich erneuerbare Energien mit flexibler Koordination, Kommunikation und Betreuung technischer Abläufe.",
      en: "We support renewable energy project teams through flexible coordination, communication, and assistance with technical workflows.",
    },
    image: windProject,
    benefits: [
      { de: "Erfahrung im industriellen Umfeld", en: "Experience in industrial environments" },
      { de: "Direkte, verständliche Kommunikation", en: "Direct, easy-to-follow communication" },
      { de: "Individuell abgestimmte Unterstützung", en: "Support tailored to each project" },
    ],
    features: [
      { de: "Projektkoordination", en: "Project coordination" },
      { de: "Unterstützung bei technischen Terminen", en: "Support with technical appointments" },
      { de: "Mehrsprachige Kommunikation", en: "Multilingual communication" },
    ],
    faqs: [],
  },
  {
    slug: "industrial-equipment",
    icon: "factory",
    title: { de: "Industrielle Anlagen", en: "Industrial equipment" },
    short: {
      de: "Projektbegleitung und technische Koordination für Industrieanlagen.",
      en: "Project guidance and technical coordination for industrial sites.",
    },
    description: {
      de: "BTS unterstützt industrielle Vorhaben direkt im Projektumfeld – von der Abstimmung zwischen Teams bis zur Koordination technischer Abläufe vor Ort.",
      en: "BTS supports industrial projects in the field, from coordinating teams to keeping technical workflows aligned on site.",
    },
    image: industrialPlant,
    benefits: [
      {
        de: "Verständnis für technische Arbeitsumgebungen",
        en: "Familiarity with technical work environments",
      },
      {
        de: "Abstimmung zwischen Teams und Partnern",
        en: "Coordination between teams and partners",
      },
      { de: "Flexible Unterstützung vor Ort", en: "Flexible on-site support" },
    ],
    features: [
      { de: "Begleitung industrieller Projekte", en: "Industrial project support" },
      { de: "Kommunikation mit Fachpartnern", en: "Communication with specialist partners" },
      { de: "Unterstützung bei der Ablaufkoordination", en: "Workflow coordination support" },
    ],
    faqs: [],
  },
  {
    slug: "technical-project-support",
    icon: "hardhat",
    title: { de: "Technische Projektbegleitung", en: "Technical project support" },
    short: {
      de: "Praktische Unterstützung und klare Kommunikation direkt am Einsatzort.",
      en: "Practical support and clear communication at the project site.",
    },
    description: {
      de: "Von der Abstimmung mit Projektpartnern bis zur Unterstützung vor Ort: BTS hilft dabei, technische Vorhaben strukturiert und verständlich zu begleiten.",
      en: "From coordinating project partners to on-site assistance, BTS helps keep technical work organized and clearly communicated.",
    },
    image: siteTeam,
    benefits: [
      { de: "Persönliche Projektbetreuung", en: "Hands-on project support" },
      { de: "Kurze Abstimmungswege", en: "Straightforward coordination" },
      { de: "Fokus auf die Anforderungen vor Ort", en: "Focused on on-site requirements" },
    ],
    features: [
      { de: "Technische Termine begleiten", en: "Support technical appointments" },
      { de: "Teams und Abläufe koordinieren", en: "Coordinate teams and workflows" },
      { de: "Projektkommunikation unterstützen", en: "Assist with project communication" },
    ],
    faqs: [],
  },
  {
    slug: "business-translation",
    icon: "languages",
    title: { de: "Business- & Fachübersetzung", en: "Business & technical translation" },
    short: {
      de: "Klare Kommunikation für internationale Geschäfts- und Technikteams.",
      en: "Clear communication for international business and technical teams.",
    },
    description: {
      de: "BTS unterstützt die Kommunikation zwischen internationalen Geschäftspartnern und technischen Teams – verständlich, sorgfältig und passend zum jeweiligen Projekt.",
      en: "BTS helps international business partners and technical teams communicate clearly, carefully, and in the context of each project.",
    },
    image: businessTeam,
    benefits: [
      {
        de: "Sprachliche Unterstützung im Geschäftsumfeld",
        en: "Language support in business settings",
      },
      { de: "Verständliche technische Kommunikation", en: "Clear technical communication" },
      { de: "Abstimmung auf Ihr Projekt", en: "Support tailored to your project" },
    ],
    features: [
      { de: "Unterstützung bei Geschäftsterminen", en: "Support with business meetings" },
      { de: "Kommunikation für technische Projekte", en: "Communication for technical projects" },
      { de: "Mehrsprachige Abstimmung", en: "Multilingual coordination" },
    ],
    faqs: [],
  },
];

const PROJECTS: Project[] = [
  {
    id: "solar-field",
    title: { de: "Solarenergie im Einsatz", en: "Solar energy in the field" },
    category: { de: "Erneuerbare Energien", en: "Renewable energy" },
    image: solarProject,
    size: "wide",
  },
  {
    id: "solar-installation",
    title: { de: "Arbeiten am Solarprojekt", en: "Solar project work" },
    category: { de: "Solarenergie", en: "Solar energy" },
    image: solarPanels,
  },
  {
    id: "wind-energy",
    title: { de: "Wind- und Solarenergie", en: "Wind and solar energy" },
    category: { de: "Erneuerbare Energien", en: "Renewable energy" },
    image: windProject,
  },
  {
    id: "industrial-equipment",
    title: { de: "Industrielle Ausrüstung", en: "Industrial equipment" },
    category: { de: "Industrie", en: "Industry" },
    image: machinery,
    size: "tall",
  },
  {
    id: "project-team",
    title: { de: "Projektteam vor Ort", en: "Project team on site" },
    category: { de: "Projektbegleitung", en: "Project support" },
    image: siteTeam,
  },
  {
    id: "business-team",
    title: { de: "Geschäftliche Zusammenarbeit", en: "Business collaboration" },
    category: { de: "Business Services", en: "Business services" },
    image: businessTeam,
    size: "tall",
  },
];

const FAQS: Faq[] = [
  {
    id: "services",
    q: { de: "Welche Leistungen bietet BTS an?", en: "What services does BTS offer?" },
    a: {
      de: "BTS unterstützt Projekte in den Bereichen erneuerbare Energien, industrielle Anlagen, technische Projektbegleitung sowie Business- und Fachübersetzung.",
      en: "BTS supports projects in renewable energy, industrial equipment, technical project guidance, and business and technical translation.",
    },
    category: { de: "Leistungen", en: "Services" },
  },
  {
    id: "languages",
    q: {
      de: "In welchen Sprachen ist Unterstützung möglich?",
      en: "Which languages can you support?",
    },
    a: {
      de: "Deutsch und Englisch sind die Sprachen dieser Website. Welche sprachliche Unterstützung für Ihr Vorhaben passt, klären wir gern im persönlichen Gespräch.",
      en: "This website is available in German and English. We are happy to discuss the language support that fits your project.",
    },
    category: { de: "Zusammenarbeit", en: "Working together" },
  },
  {
    id: "project-scope",
    q: { de: "Unterstützt BTS auch direkt vor Ort?", en: "Can BTS support projects on site?" },
    a: {
      de: "Die Projektbegleitung vor Ort kann passend zu den Anforderungen Ihres Vorhabens abgestimmt werden. Schreiben Sie uns kurz, worum es geht.",
      en: "On-site support can be discussed around your project's needs. Send us a short note about what you have in mind.",
    },
    category: { de: "Projektbegleitung", en: "Project support" },
  },
  {
    id: "contact",
    q: { de: "Wie kann ich eine Anfrage stellen?", en: "How can I make an enquiry?" },
    a: {
      de: "Nutzen Sie das Kontaktformular und nennen Sie uns Ihre Kontaktdaten sowie eine kurze Beschreibung Ihres Projekts.",
      en: "Use the contact form and include your details along with a short description of your project.",
    },
    category: { de: "Kontakt", en: "Contact" },
  },
];

const ABOUT: About = {
  title: {
    de: "Technisches Verständnis. Klare Zusammenarbeit.",
    en: "Technical understanding. Clear collaboration.",
  },
  lead: {
    de: "BTS verbindet Business Services mit praktischer Erfahrung in technischen und industriellen Projektumgebungen.",
    en: "BTS brings business services together with practical experience in technical and industrial project environments.",
  },
  body: {
    de: "Unser Anspruch ist eine verlässliche Kommunikation und passende Unterstützung für jedes Vorhaben – von erneuerbaren Energien und Industrieanlagen bis zu mehrsprachiger Geschäftskommunikation.",
    en: "Our focus is dependable communication and support that fits each project, from renewable energy and industrial sites to multilingual business communication.",
  },
  why: [
    {
      de: "Projektunterstützung, abgestimmt auf Ihren Bedarf",
      en: "Project support tailored to your needs",
    },
    {
      de: "Technische und geschäftliche Kommunikation aus einer Hand",
      en: "Technical and business communication in one place",
    },
    {
      de: "Praxisnah und ansprechbar im Projektalltag",
      en: "Practical and responsive throughout the project",
    },
    { de: "Zusammenarbeit auf Deutsch und Englisch", en: "Collaboration in German and English" },
  ],
  image: siteTeam,
};

export const api = {
  services: () => SERVICES,
  service: (slug: string) => SERVICES.find((service) => service.slug === slug),
  projects: () => PROJECTS,
  faqs: () => FAQS,
  about: () => ABOUT,
};

export const COMPANY = {
  name: "BTS",
  fullName: "Business Translations & Service",
  personName: "Hocine Koulache",
  address: "Josf-wild-str.14",
  postalAddress: "97294 Unterpleichfeld",
  email: "hocine@koulache-bts.com",
  website: "www.koulache-bts.com",
};
