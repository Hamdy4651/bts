import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { useLang, tr } from "@/lib/i18n";
import { api, type Bilingual } from "@/lib/data";
import { Reveal } from "@/components/site/Reveal";
import { QuoteForm } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const svc = api.service(params.slug);
    if (!svc) throw notFound();
    return { svc };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.svc;
    if (!s) return { meta: [{ title: "Service – BTS" }] };
    return {
      meta: [
        { title: `${s.title.de} – BTS` },
        { name: "description", content: s.short.de },
        { property: "og:title", content: `${s.title.de} – BTS` },
        { property: "og:description", content: s.short.de },
        { property: "og:image", content: s.image },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="text-3xl font-bold text-white">Leistung nicht gefunden</h1>
      <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-[#009AD9]">
        <ArrowLeft className="h-4 w-4" /> Zurück zu allen Leistungen
      </Link>
    </div>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { svc } = Route.useLoaderData();
  const { t, lang } = useLang();
  return (
    <>
      <section className="relative pt-10 pb-20 lg:pt-16 lg:pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#036C9B]/15 blur-[120px]" />
        <div className="container-page relative">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> {t("common.backToServices")}
          </Link>
          <div className="mt-8 grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold text-white">{tr(svc.title, lang)}</h1>
                <p className="mt-5 text-lg text-[#9CA3AF]">{tr(svc.short, lang)}</p>
                <p className="mt-5 text-white/80 leading-relaxed">{tr(svc.description, lang)}</p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#009AD9] to-[#036C9B] px-6 py-3.5 text-sm font-semibold text-[#04242F]"
                  >
                    {t("hero.cta1")}
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-2xl shadow-card">
                <img
                  src={svc.image}
                  alt={tr(svc.title, lang)}
                  className="w-full h-[460px] object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#030303] border-y border-white/5">
        <div className="container-page grid lg:grid-cols-2 gap-12">
          <Reveal>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
                {t("common.benefits")}
              </div>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-white">
                Warum diese Leistung
              </h2>
              <ul className="mt-7 space-y-3.5">
                {svc.benefits.map((b: Bilingual) => (
                  <li key={tr(b, lang)} className="flex gap-3">
                    <div className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#009AD9]/15">
                      <Check className="h-3 w-3 text-[#009AD9]" strokeWidth={3} />
                    </div>
                    <span className="text-white/85">{tr(b, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
                {t("common.features")}
              </div>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-white">Was enthalten ist</h2>
              <ul className="mt-7 space-y-3.5">
                {svc.features.map((f: Bilingual) => (
                  <li key={tr(f, lang)} className="flex gap-3">
                    <div className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#009AD9]/15">
                      <Check className="h-3 w-3 text-[#009AD9]" strokeWidth={3} />
                    </div>
                    <span className="text-white/85">{tr(f, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page grid lg:grid-cols-2 gap-12">
          <Reveal>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
                {t("quote.title")}
              </div>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-white">
                Sprechen wir über Ihr Projekt.
              </h2>
              <p className="mt-4 text-[#9CA3AF]">{t("quote.subtitle")}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
