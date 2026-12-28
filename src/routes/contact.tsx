import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Languages, MapPin, UserRound, Wrench } from "lucide-react";
import projectImage from "@/assets/WhatsApp Image 2026-11-16 at 7.18.12 PM (3).jpeg";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Hocine Koulache – BTS" },
      {
        name: "description",
        content:
          "Contact BTS about technical project support, business services or multilingual communication.",
      },
      { property: "og:title", content: "Contact BTS" },
      { property: "og:description", content: "Tell us about your project." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, lang } = useLang();

  return (
    <section className="py-16 lg:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-5 lg:gap-12">
        <Reveal className="lg:col-span-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {t("nav.contact")}
            </div>
            <h1 className="mt-3 text-4xl font-bold text-foreground lg:text-5xl">
              Hocine Koulache
            </h1>
            <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
                <UserRound className="h-5 w-5 shrink-0 text-brand" />
                <span className="font-medium text-foreground">{COMPANY.personName}</span>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>
                  {COMPANY.address}
                  <br />
                  {COMPANY.postalAddress}
                </span>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-xl border border-border">
              <img
                src={projectImage}
                alt={
                  lang === "de"
                    ? "Team bei einem technischen Projekt"
                    : "Team working on a technical project"
                }
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2">
                <Wrench className="h-4 w-4 text-brand" />
                {lang === "de" ? "Technische Projektbegleitung" : "Technical project support"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2">
                <Languages className="h-4 w-4 text-brand" />
                {lang === "de" ? "Business Services" : "Business services"}
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <QuoteForm />
        </Reveal>
      </div>
      <div className="container-page mt-8 text-sm text-muted-foreground">
        <Link to="/" className="inline-flex items-center gap-2 hover:text-brand">
          {lang === "de" ? "Zur Startseite" : "Back to home"} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
