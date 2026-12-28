import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Factory,
  HeartPulse,
  Languages,
  Mail,
  MapPin,
  ShieldCheck,
  Sun,
  Wind,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import heroVideo from "@/assets/bts_promo.mp4";
import heroPoster from "@/assets/3.png";
import projectTeam from "@/assets/WhatsApp Image 2026-11-16 at 7.18.12 PM (3).jpeg";
import businessTeam from "@/assets/WhatsApp Image 2026-11-16 at 7.11.51 PM.jpeg";
import machinery from "@/assets/WhatsApp Image 2026-11-16 at 7.18.13 PM (3).jpeg";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { api, COMPANY } from "@/lib/data";
import { tr, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BTS – Business Translations & Service" },
      {
        name: "description",
        content:
          "Business services, technical project support and multilingual communication for industrial and renewable energy projects.",
      },
      { property: "og:title", content: "BTS – Business Translations & Service" },
      {
        property: "og:description",
        content: "Technical project support and clear communication for business and industry.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const serviceIcons = {
  sun: Sun,
  wind: Wind,
  factory: Factory,
  hardhat: Wrench,
  languages: Languages,
};

function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Services />
      <Guides />
      <BeforeAfter />
      <Gallery />
      <Stats />
      <WhyBts />
      <Process />
      <Team />
      <Partnership />
      <Countries />
      <FinalCta />
      <Contact />
    </>
  );
}

function Hero() {
  const { lang } = useLang();
  const isGerman = lang === "de";

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#05222c]">
      <div className="container-page py-6 sm:py-8 lg:py-10">
        <div className="grid items-stretch overflow-hidden rounded-2xl border border-white/10 bg-[#082d3b] shadow-card lg:min-h-[620px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[420px] lg:min-h-full">
            <video
              aria-hidden="true"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={heroPoster}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05222c]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#082d3b]/25" />
          </div>

          <div className="relative flex items-center bg-[radial-gradient(circle_at_top_right,rgba(88,133,5,0.18),transparent_38%),linear-gradient(145deg,#082d3b,#05222c)] px-6 py-10 sm:px-10 lg:px-12">
            <div className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand"
              >
                <span className="h-2 w-2 rounded-full bg-brand" />
                {isGerman
                  ? "Business · Industrie · Energie"
                  : "Business · Industry · Energy"}
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="mt-6 text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem]"
              >
                {isGerman ? (
                  <>
                    Energie und Industrie
                    <br />
                    <span className="text-[#8cc63f]">Projekt</span>
                  </>
                ) : (
                  <>
                    Energy and industry
                    <br />
                    <span className="text-[#8cc63f]">Projects</span>
                  </>
                )}
              </motion.h1>
              <div className="mt-5 border-l-4 border-brand pl-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                {isGerman ? (
                  <>
                    Gemeinsam in eine
                    <br />
                    <span className="text-[#8cc63f]">nachhaltige Zukunft.</span>
                  </>
                ) : (
                  <>
                    Together into a
                    <br />
                    <span className="text-[#8cc63f]">sustainable future.</span>
                  </>
                )}
              </div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
              >
                {isGerman
                  ? "BTS – Ihr starker Partner für Investition, Innovation und nachhaltige Entwicklung."
                  : "BTS – Your strong partner for investment, innovation and sustainable development."}
              </motion.p>
              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  {
                    icon: Sun,
                    title: isGerman ? "Erneuerbare Energien" : "Renewable energies",
                    text: isGerman ? "Investition & Projekte" : "Investment & projects",
                  },
                  {
                    icon: Wrench,
                    title: isGerman ? "Projektpartnerschaften" : "Project partnerships",
                    text: isGerman ? "Planung, Umsetzung und Unterstützung" : "Planning, delivery and support",
                  },
                  {
                    icon: Factory,
                    title: isGerman ? "Industrie" : "Industry",
                    text: isGerman ? "Technologie & Innovation" : "Technology & innovation",
                  },
                  {
                    icon: HeartPulse,
                    title: isGerman ? "Gesundheitswesen" : "Healthcare",
                    text: isGerman ? "Qualität & Fortschritt" : "Quality & progress",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-lg border border-brand/35 bg-[#082d3b]/80 p-3 text-center"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[#8cc63f]" />
                    <div className="mt-2 text-xs font-bold leading-tight text-white">{title}</div>
                    <div className="mt-1 text-[10px] leading-snug text-white/60">{text}</div>
                  </div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-105"
                >
                  {isGerman ? "Projekt besprechen" : "Discuss a project"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:border-brand hover:text-brand"
                >
                  {isGerman ? "Leistungen entdecken" : "Explore services"}
                </a>
              </motion.div>
              <div className="mt-8 grid grid-cols-2 gap-2 border-t border-white/10 pt-5 text-xs font-medium text-white/75 sm:grid-cols-3">
                {[
                  isGerman ? "Projektbegleitung" : "Project support",
                  isGerman ? "Business Services" : "Business services",
                  isGerman ? "Mehrsprachige Kommunikation" : "Multilingual communication",
                ].map((label) => (
                  <span key={label} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-brand" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const { lang } = useLang();
  const categories = [
    { icon: Sun, title: lang === "de" ? "Solarenergie" : "Solar energy" },
    { icon: Wind, title: lang === "de" ? "Erneuerbare Energien" : "Renewable energy" },
    { icon: Factory, title: lang === "de" ? "Industrielle Anlagen" : "Industrial equipment" },
    { icon: Languages, title: lang === "de" ? "Business Services" : "Business services" },
  ];

  return (
    <section id="categories" className="border-b border-border bg-background py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Kompetenzen" : "Expertise"}
          title={
            lang === "de" ? "Energie und Industrie Projekte" : "Energy and industry projects"
          }
          description={
            lang === "de"
              ? "Flexible Unterstützung für technische Projekte und internationale Zusammenarbeit."
              : "Flexible support for technical projects and international collaboration."
          }
        />
        <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map(({ icon: Icon, title }) => (
            <a
              key={title}
              href="#services"
              className="group flex min-h-40 flex-col justify-between rounded-xl border border-border bg-card p-5 transition hover:-translate-y-1 hover:border-brand/50 sm:min-h-48 sm:p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-8 flex items-end justify-between gap-2">
                <h3 className="font-semibold text-foreground sm:text-lg">{title}</h3>
                <ArrowRight className="mb-1 h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const { lang } = useLang();
  const [selected, setSelected] = useState("all");
  const services = api.services();
  const categories = [
    { key: "all", label: lang === "de" ? "Alle" : "All" },
    { key: "energy", label: lang === "de" ? "Energie" : "Energy" },
    { key: "industrial", label: lang === "de" ? "Industrie" : "Industry" },
    { key: "business", label: "Business" },
  ];
  const visibleServices =
    selected === "all"
      ? services
      : services.filter((service) => {
          if (selected === "energy")
            return ["solar-energy", "renewable-energy"].includes(service.slug);
          if (selected === "industrial")
            return ["industrial-equipment", "technical-project-support"].includes(service.slug);
          return service.slug === "business-translation";
        });

  return (
    <section id="services" className="bg-card-elev py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Unser Angebot" : "Our services"}
          title={lang === "de" ? "Leistungen für Ihr Projekt" : "Services for your project"}
          description={
            lang === "de"
              ? "Technische Unterstützung und klare Kommunikation – passend zu Ihrem Vorhaben."
              : "Technical support and clear communication, tailored to your project."
          }
        />
        <div
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label={lang === "de" ? "Leistungen filtern" : "Filter services"}
        >
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              aria-pressed={selected === category.key}
              onClick={() => setSelected(category.key)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${selected === category.key ? "border-brand bg-brand text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-brand/60 hover:text-foreground"}`}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.slug} delay={index * 0.04}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="group block h-full overflow-hidden rounded-xl border border-border bg-background transition hover:-translate-y-1 hover:border-brand/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={tr(service.title, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    <span className="absolute bottom-4 left-4 grid h-10 w-10 place-items-center rounded-lg bg-background/85 text-brand backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-foreground">
                      {tr(service.title, lang)}
                    </h3>
                    <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                      {tr(service.short, lang)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      {lang === "de" ? "Details" : "Details"}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Guides() {
  const { lang } = useLang();
  const faqs = api.faqs().slice(0, 3);

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Zusammenarbeit" : "Working together"}
          title={
            lang === "de" ? "Gut informiert ins Projekt starten" : "Start your project with clarity"
          }
          description={
            lang === "de"
              ? "Ein paar Antworten zu Leistungen, Kommunikation und Projektbegleitung."
              : "A few answers about our services, communication and project support."
          }
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {faqs.map((faq) => (
            <Link
              key={faq.id}
              to="/faq"
              className="group flex min-h-48 flex-col rounded-xl border border-border bg-card p-5 transition hover:border-brand/50"
            >
              <span className="text-xs font-semibold uppercase text-brand">
                {faq.category
                  ? tr(faq.category, lang)
                  : lang === "de"
                    ? "Gut zu wissen"
                    : "Good to know"}
              </span>
              <h3 className="mt-4 text-base font-semibold leading-snug text-foreground">
                {tr(faq.q, lang)}
              </h3>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                {lang === "de" ? "Antwort lesen" : "Read answer"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const { lang } = useLang();
  return (
    <section className="bg-card-elev py-16 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow={lang === "de" ? "Im Projekt" : "In the field"}
            title={lang === "de" ? "Erfahrung vor Ort zählt" : "On-site experience matters"}
            description={
              lang === "de"
                ? "Einblicke in Energie- und Industrieprojekte aus dem Arbeitsalltag unseres Teams."
                : "A look at energy and industrial projects from our team's day-to-day work."
            }
          />
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-brand"
          >
            {lang === "de" ? "Projekte ansehen" : "View projects"}{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Reveal>
          <img
            src={machinery}
            alt={
              lang === "de" ? "Industrielle Produktionsanlage" : "Industrial production equipment"
            }
            loading="lazy"
            className="h-72 w-full rounded-xl object-cover sm:h-96"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const { lang } = useLang();
  const projects = api.projects();

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Einblicke" : "In focus"}
          title={
            lang === "de" ? "Industrie und Energie in Bildern" : "Industry and energy in pictures"
          }
          description={
            lang === "de"
              ? "Ausgewählte Eindrücke aus industriellen Umgebungen und Energieprojekten."
              : "Selected views of industrial environments and energy projects."
          }
        />
        <div className="mt-9 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:grid-cols-3 lg:grid-cols-4">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to="/projects"
              className={`group relative overflow-hidden rounded-lg bg-card ${index === 0 || index === 4 ? "row-span-2" : ""}`}
            >
              <img
                src={project.image}
                alt={tr(project.title, lang)}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="text-xs font-semibold text-brand">
                  {tr(project.category, lang)}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-foreground">
                  {tr(project.title, lang)}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { lang } = useLang();
  const items = [
    { icon: Sun, label: lang === "de" ? "Erneuerbare Energien" : "Renewable energy" },
    { icon: Factory, label: lang === "de" ? "Industrieprojekte" : "Industrial projects" },
    { icon: ClipboardCheck, label: lang === "de" ? "Projektbegleitung" : "Project support" },
    { icon: Languages, label: lang === "de" ? "Business Services" : "Business services" },
  ];

  return (
    <section className="border-y border-border bg-card-elev py-12">
      <div className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-3 text-center">
            <Icon className="h-5 w-5 shrink-0 text-brand" />
            <span className="text-sm font-semibold text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyBts() {
  const { lang } = useLang();
  const reasons = api.about().why;
  const points = [
    {
      icon: ClipboardCheck,
      title: lang === "de" ? "Strukturiert" : "Well coordinated",
      text:
        lang === "de"
          ? "Klare Abstimmung und Unterstützung passend zum Projekt."
          : "Clear coordination and support suited to your project.",
    },
    {
      icon: ShieldCheck,
      title: lang === "de" ? "Praxisnah" : "Practical",
      text:
        lang === "de"
          ? "Technische Vorhaben und Anforderungen vor Ort im Blick."
          : "Focused on technical work and on-site requirements.",
    },
    {
      icon: Languages,
      title: lang === "de" ? "Mehrsprachig" : "Multilingual",
      text:
        lang === "de"
          ? "Business- und Fachkommunikation auf Deutsch und Englisch."
          : "Business and technical communication in German and English.",
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Warum BTS?" : "Why BTS?"}
          title={
            lang === "de"
              ? "Gute Zusammenarbeit beginnt mit Klarheit"
              : "Great collaboration starts with clarity"
          }
          description={
            lang === "de"
              ? "Ein verlässlicher Ansprechpartner für technische Aufgaben und Business-Kommunikation."
              : "A reliable point of contact for technical tasks and business communication."
          }
        />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand/10 text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div
              key={tr(reason, lang)}
              className="flex items-start gap-3 text-sm text-foreground/85"
            >
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              {tr(reason, lang)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { lang } = useLang();
  const steps =
    lang === "de"
      ? [
          ["01", "Anliegen verstehen", "Wir stimmen Anforderungen und Ziele gemeinsam ab."],
          ["02", "Unterstützung planen", "Wir klären die passenden Aufgaben und Ansprechpartner."],
          [
            "03",
            "Im Projekt begleiten",
            "BTS unterstützt die Zusammenarbeit während der Umsetzung.",
          ],
          ["04", "Ergebnisse abstimmen", "Wir halten Kommunikation und nächste Schritte klar."],
        ]
      : [
          ["01", "Understand the need", "We align on your requirements and goals."],
          ["02", "Plan the support", "We agree on the right tasks and points of contact."],
          ["03", "Support the project", "BTS assists collaboration throughout delivery."],
          ["04", "Align on outcomes", "We keep communication and next steps clear."],
        ];

  return (
    <section className="bg-card-elev py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={lang === "de" ? "Zusammenarbeit" : "Working together"}
          title={
            lang === "de"
              ? "Ein klarer Rahmen für Ihr Vorhaben"
              : "A clear framework for your project"
          }
          description={
            lang === "de"
              ? "Wir stimmen die Unterstützung direkt auf Ihr Projekt ab."
              : "We tailor our support directly to your project."
          }
        />
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <article key={number} className="border-t-2 border-brand bg-background p-5 sm:p-6">
              <span className="text-sm font-bold text-brand">{number}</span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const { lang } = useLang();
  const about = api.about();

  return (
    <section className="py-16 sm:py-20">
      <div className="container-page grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="grid grid-cols-5 gap-3">
            <img
              src={projectTeam}
              alt={
                lang === "de"
                  ? "Projektteam bei der Arbeit vor Ort"
                  : "Project team working on site"
              }
              loading="lazy"
              className="col-span-3 h-72 w-full rounded-xl object-cover sm:h-96"
            />
            <img
              src={businessTeam}
              alt={lang === "de" ? "Geschäftliche Zusammenarbeit" : "Business collaboration"}
              loading="lazy"
              className="col-span-2 mt-8 h-56 w-full rounded-xl object-cover sm:h-72"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <div className="text-xs font-semibold uppercase text-brand">
              {lang === "de" ? "Über BTS" : "About BTS"}
            </div>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
              {tr(about.title, lang)}
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{tr(about.lead, lang)}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{tr(about.body, lang)}</p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-brand"
            >
              {lang === "de" ? "Mehr über BTS" : "More about BTS"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Partnership() {
  const { lang } = useLang();
  const focusAreas = [
    {
      icon: Sun,
      title: lang === "de" ? "Energieprojekte" : "Energy projects",
      text:
        lang === "de"
          ? "Einblicke aus Solar- und Windenergieumgebungen."
          : "Experience across solar and wind energy environments.",
    },
    {
      icon: Factory,
      title: lang === "de" ? "Industrielle Abläufe" : "Industrial workflows",
      text:
        lang === "de"
          ? "Verständnis für technische Teams und Projektalltag."
          : "Understanding of technical teams and day-to-day project work.",
    },
    {
      icon: Languages,
      title: lang === "de" ? "Klare Kommunikation" : "Clear communication",
      text:
        lang === "de"
          ? "Business- und Fachkommunikation für internationale Zusammenarbeit."
          : "Business and technical communication for international collaboration.",
    },
  ];

  return (
    <section className="bg-card-elev py-16 sm:py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow={lang === "de" ? "BTS in der Praxis" : "BTS in practice"}
            title={
              lang === "de"
                ? "Ein Partner für Business und Technik"
                : "A partner for business and technology"
            }
            description={
              lang === "de"
                ? "Wir verbinden Projekterfahrung, technische Unterstützung und klare Kommunikation."
                : "We bring project experience, technical support, and clear communication together."
            }
          />
          <div className="mt-7 space-y-4">
            {focusAreas.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Reveal>
          <img
            src={projectTeam}
            alt={lang === "de" ? "Team bei einem Energieprojekt" : "Team at an energy project"}
            loading="lazy"
            className="h-72 w-full rounded-xl object-cover sm:h-96"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Countries() {
  const { lang } = useLang();
  const countries = [
    {
      code: "DZ",
      flag: "🇩🇿",
      name: lang === "de" ? "Algerien" : "Algeria",
      role:
        lang === "de"
          ? "Hauptmarkt und zentrale Projektunterstützung"
          : "Primary market and central project support",
      primary: true,
    },
    {
      code: "DE",
      flag: "🇩🇪",
      name: lang === "de" ? "Deutschland" : "Germany",
      role: lang === "de" ? "Europäischer Partnermarkt" : "European partner market",
    },
    {
      code: "EG",
      flag: "🇪🇬",
      name: lang === "de" ? "Ägypten" : "Egypt",
      role: lang === "de" ? "Regionaler Markt" : "Regional market",
    },
    {
      code: "SA",
      flag: "🇸🇦",
      name: lang === "de" ? "Saudi-Arabien" : "Saudi Arabia",
      role: lang === "de" ? "Regionaler Markt" : "Regional market",
    },
    {
      code: "TN",
      flag: "🇹🇳",
      name: lang === "de" ? "Tunesien" : "Tunisia",
      role: lang === "de" ? "Regionaler Markt" : "Regional market",
    },
    {
      code: "LY",
      flag: "🇱🇾",
      name: lang === "de" ? "Libyen" : "Libya",
      role: lang === "de" ? "Regionaler Markt" : "Regional market",
    },
  ];

  return (
    <section className="overflow-hidden border-y border-border bg-[#05222c] py-16 text-white sm:py-20">
      <div className="container-page">
        <Reveal>
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                {lang === "de" ? "Länder" : "Countries"}
              </div>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                {lang === "de"
                  ? "Unsere internationale Projektpräsenz"
                  : "Our international project coverage"}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
                {lang === "de"
                  ? "Technische Unterstützung und klare Business-Kommunikation in Algerien und internationalen Märkten."
                  : "Technical support and clear business communication across Algeria and international markets."}
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
              <MapPin className="h-4 w-4" />
              {lang === "de" ? "Algerien im Fokus" : "Algeria in focus"}
            </div>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {countries.map((country, index) => (
            <Reveal key={country.code} delay={index * 0.04}>
              <article
                className={`group relative h-full overflow-hidden rounded-xl border p-5 transition duration-300 hover:-translate-y-1 ${
                  country.primary
                    ? "border-brand bg-gradient-to-br from-brand/20 to-brand/5 lg:col-span-2"
                    : "border-white/10 bg-white/[0.04] hover:border-brand/50"
                } ${country.primary ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                {country.primary && (
                  <div className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    {lang === "de" ? "Hauptmarkt" : "Primary market"}
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <span
                    className={`grid shrink-0 place-items-center rounded-lg border text-2xl ${
                      country.primary
                        ? "h-16 w-16 border-brand/40 bg-brand/10"
                        : "h-12 w-12 border-white/10 bg-white/[0.05]"
                    }`}
                    aria-hidden="true"
                  >
                    {country.flag}
                  </span>
                  <div className={country.primary ? "pr-20" : ""}>
                    <div className="text-[10px] font-bold tracking-[0.18em] text-white/40">
                      {country.code}
                    </div>
                    <h3 className={`mt-1 font-bold ${country.primary ? "text-2xl" : "text-lg"}`}>
                      {country.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-white/65">{country.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const { lang } = useLang();
  return (
    <section className="bg-brand py-12 text-primary-foreground sm:py-16">
      <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            {lang === "de"
              ? "Sie planen ein technisches Projekt?"
              : "Planning a technical project?"}
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            {lang === "de"
              ? "Lassen Sie uns über die passende Unterstützung sprechen."
              : "Let's discuss the support that fits your needs."}
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-background px-5 py-3 font-semibold text-foreground transition hover:opacity-90"
        >
          {lang === "de" ? "Kontakt aufnehmen" : "Get in touch"} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Contact() {
  const { lang } = useLang();
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="text-xs font-semibold uppercase text-brand">
            {lang === "de" ? "Kontakt" : "Contact"}
          </div>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            {lang === "de" ? "Erzählen Sie uns von Ihrem Vorhaben." : "Tell us about your project."}
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
            {lang === "de"
              ? "Beschreiben Sie kurz, wobei Sie Unterstützung brauchen. Wir stimmen die nächsten Schritte mit Ihnen ab."
              : "Tell us briefly what kind of support you need. We will discuss the next steps with you."}
          </p>
          <div className="mt-7 flex items-center gap-3 rounded-lg border border-border bg-card p-4">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand/10 text-brand">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-foreground">{COMPANY.personName}</span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm text-foreground transition hover:border-brand/50"
            >
              <Mail className="h-4 w-4 shrink-0 text-brand" />
              {COMPANY.email}
            </a>
            <a
              href={`https://${COMPANY.website}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm text-foreground transition hover:border-brand/50"
            >
              <MapPin className="h-4 w-4 shrink-0 text-brand" />
              <span>
                {COMPANY.address}, {COMPANY.postalAddress}
              </span>
            </a>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <div className="text-xs font-semibold uppercase text-brand">{eyebrow}</div>
        <h2 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </Reveal>
  );
}
