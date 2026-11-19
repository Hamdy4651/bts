import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useLang, tr } from "@/lib/i18n";
import { api } from "@/lib/data";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BTS – Business Translations & Service" },
      {
        name: "description",
        content: "Learn about BTS and our support for industrial and renewable energy projects.",
      },
      { property: "og:title", content: "About BTS" },
      { property: "og:description", content: "Technical understanding and clear collaboration." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, lang } = useLang();
  const about = api.about();

  return (
    <>
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute right-0 top-10 h-[400px] w-[400px] rounded-full bg-brand/15 blur-[120px]" />
        <div className="container-page relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {t("about.eyebrow")}
              </div>
              <h1 className="mt-3 text-4xl font-bold text-foreground lg:text-6xl">
                {tr(about.title, lang)}
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">{tr(about.lead, lang)}</p>
              <p className="mt-4 leading-relaxed text-foreground/80">{tr(about.body, lang)}</p>
              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                {t("about.cta")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src={about.image}
                alt={
                  lang === "de"
                    ? "BTS-Team in einem technischen Projektumfeld"
                    : "BTS team in a technical project environment"
                }
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-card-elev py-16 lg:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                {lang === "de" ? "Warum BTS" : "Why BTS"}
              </div>
              <h2 className="mt-3 text-3xl font-bold text-foreground lg:text-4xl">
                {lang === "de"
                  ? "Erfahrung, die Zusammenarbeit einfacher macht."
                  : "Experience that makes collaboration easier."}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {about.why.map((reason) => (
                <li
                  key={tr(reason, lang)}
                  className="flex gap-3 rounded-xl border border-border bg-background p-5"
                >
                  <div className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-brand/15">
                    <Check className="h-3.5 w-3.5 text-brand" strokeWidth={3} />
                  </div>
                  <span className="text-foreground/90">{tr(reason, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
