import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Factory, Languages, Sun, Wind, Wrench } from "lucide-react";
import { useLang, tr } from "@/lib/i18n";
import { api } from "@/lib/data";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services – BTS Business Translations & Service" },
      {
        name: "description",
        content:
          "Technical project support, business services, renewable energy and industrial coordination.",
      },
      { property: "og:title", content: "BTS Services" },
      {
        property: "og:description",
        content: "Project support for industry, renewable energy and business communication.",
      },
    ],
  }),
  component: ServicesPage,
});

const ICONS = { sun: Sun, wind: Wind, factory: Factory, hardhat: Wrench, languages: Languages };

function ServicesPage() {
  const { t, lang } = useLang();
  const services = api.services();
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
              {t("services.eyebrow")}
            </div>
            <h1 className="mt-3 text-4xl lg:text-6xl font-bold text-white">
              {t("services.title")}
            </h1>
            <p className="mt-5 text-[#9CA3AF] text-lg">{t("services.subtitle")}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group block h-full rounded-2xl bg-[#082D3B] border border-white/5 overflow-hidden hover:border-[#009AD9]/50 transition-all"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={tr(s.title, lang)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082D3B] to-transparent" />
                    <div className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-xl bg-[#04242F]/80 backdrop-blur border border-white/10">
                      <Icon className="h-5 w-5 text-[#009AD9]" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#009AD9] transition-colors">
                      {tr(s.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
                      {tr(s.short, lang)}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#009AD9] group-hover:gap-2.5 transition-all">
                      {t("services.more")} <ArrowRight className="h-4 w-4" />
                    </div>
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
