import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "de" | "en";

type Dict = Record<string, { de: string; en: string }>;

export const T: Dict = {
  "nav.home": { de: "Home", en: "Home" },
  "nav.services": { de: "Leistungen", en: "Services" },
  "nav.about": { de: "Über uns", en: "About" },
  "nav.projects": { de: "Projekte", en: "Projects" },
  "nav.faq": { de: "FAQ", en: "FAQ" },
  "nav.contact": { de: "Kontakt", en: "Contact" },
  "nav.cta": { de: "Projekt besprechen", en: "Discuss a project" },

  "hero.eyebrow": {
    de: "Business Services · Industrie · Energie",
    en: "Business services · Industry · Energy",
  },
  "hero.title": {
    de: "Technik und Business. Klar verbunden.",
    en: "Industry and business. Clearly connected.",
  },
  "hero.subtitle": {
    de: "Technische Projektbegleitung, Business Services und mehrsprachige Kommunikation für Industrie- und Energieprojekte.",
    en: "Technical project guidance, business services, and multilingual communication for industrial and energy projects.",
  },
  "hero.cta1": { de: "Projekt besprechen", en: "Discuss a project" },
  "hero.cta2": { de: "Leistungen entdecken", en: "Explore services" },
  "trust.1": { de: "Technisch", en: "Technical" },
  "trust.2": { de: "Praxisnah", en: "Practical" },
  "trust.3": { de: "Mehrsprachig", en: "Multilingual" },
  "trust.4": { de: "Individuell", en: "Tailored" },

  "stats.title": { de: "Unsere Schwerpunkte", en: "Our focus areas" },
  "stats.jobs": { de: "Energieprojekte", en: "Energy projects" },
  "stats.years": { de: "Industrie", en: "Industry" },
  "stats.rating": { de: "Projektbegleitung", en: "Project support" },
  "stats.team": { de: "Business Services", en: "Business services" },

  "services.eyebrow": { de: "Unsere Leistungen", en: "Our Services" },
  "services.title": { de: "Leistungen für Ihr Projekt", en: "Services for your project" },
  "services.subtitle": {
    de: "Technische Unterstützung und klare Kommunikation – passend zu Ihrem Vorhaben.",
    en: "Technical support and clear communication, tailored to your project.",
  },
  "services.more": { de: "Mehr erfahren", en: "Learn more" },
  "services.viewAll": { de: "Alle Leistungen ansehen", en: "View all services" },

  "about.eyebrow": { de: "Über BTS", en: "About BTS" },
  "about.cta": { de: "Jetzt Kontakt aufnehmen", en: "Get in touch" },

  "projects.eyebrow": { de: "Referenzen", en: "Projects" },
  "projects.title": { de: "Ausgewählte Arbeiten", en: "Selected work" },
  "projects.subtitle": {
    de: "Einblicke in technische und industrielle Projektumgebungen.",
    en: "A look at technical and industrial project environments.",
  },

  "reviews.eyebrow": { de: "BTS in der Praxis", en: "BTS in practice" },
  "reviews.title": {
    de: "Ein Partner für Business und Technik",
    en: "A partner for business and technology",
  },

  "faq.eyebrow": { de: "Häufige Fragen", en: "Frequently asked questions" },
  "faq.title": { de: "Antworten, die Sie suchen", en: "Answers you're looking for" },
  "faq.search": { de: "Frage suchen…", en: "Search a question…" },
  "faq.none": { de: "Keine Treffer.", en: "No results." },

  "quote.title": { de: "Projekt besprechen", en: "Discuss a project" },
  "quote.subtitle": {
    de: "Beschreiben Sie kurz, wobei Sie Unterstützung brauchen.",
    en: "Tell us briefly what kind of support you need.",
  },
  "quote.name": { de: "Name", en: "Name" },
  "quote.phone": { de: "Telefon", en: "Phone" },
  "quote.email": { de: "E-Mail", en: "Email" },
  "quote.service": { de: "Leistung", en: "Service" },
  "quote.date": { de: "Wunschtermin", en: "Preferred date" },
  "quote.address": { de: "Anschrift / Ort", en: "Address / City" },
  "quote.message": { de: "Nachricht", en: "Message" },
  "quote.submit": { de: "Anfrage absenden", en: "Send request" },
  "quote.success": {
    de: "Danke! Wir melden uns in Kürze.",
    en: "Thanks! We'll get back to you shortly.",
  },
  "quote.consent": {
    de: "Ich stimme der Verarbeitung meiner Daten gemäß Datenschutzerklärung zu.",
    en: "I consent to the processing of my data per the privacy policy.",
  },

  "footer.tagline": {
    de: "Business Services, technische Projektbegleitung und mehrsprachige Kommunikation für Industrie und erneuerbare Energien.",
    en: "Business services, technical project support and multilingual communication for industry and renewable energy.",
  },
  "footer.services": { de: "Leistungen", en: "Services" },
  "footer.company": { de: "Unternehmen", en: "Company" },
  "footer.legal": { de: "Rechtliches", en: "Legal" },
  "footer.imprint": { de: "Impressum", en: "Imprint" },
  "footer.privacy": { de: "Datenschutz", en: "Privacy" },
  "footer.agb": { de: "AGB", en: "Terms" },
  "footer.rights": { de: "Alle Rechte vorbehalten.", en: "All rights reserved." },

  "common.benefits": { de: "Vorteile", en: "Benefits" },
  "common.features": { de: "Leistungen", en: "Features" },
  "common.faq": { de: "Häufige Fragen", en: "FAQ" },
  "common.backToServices": { de: "Zurück zu allen Leistungen", en: "Back to all services" },
  "common.notFound": { de: "Leistung nicht gefunden", en: "Service not found" },
};

const LangCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: keyof typeof T) => string;
}>({
  lang: "de",
  setLang: () => {},
  t: (k) => String(k),
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("lang") as Lang)) || null;
    if (saved === "de" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };
  const t = (k: keyof typeof T) => (T[k] ? T[k][lang] : String(k));
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}

export function tr<T extends { de: string; en: string }>(obj: T, lang: Lang) {
  return obj[lang];
}
