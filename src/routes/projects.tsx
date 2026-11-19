import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang, tr } from "@/lib/i18n";
import { api } from "@/lib/data";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects – BTS Business Translations & Service" },
      {
        name: "description",
        content: "Project images from renewable energy and industrial environments.",
      },
      { property: "og:title", content: "BTS Projects" },
      { property: "og:description", content: "Selected views of energy and industrial projects." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { t, lang } = useLang();
  const projects = api.projects();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
              {t("projects.eyebrow")}
            </div>
            <h1 className="mt-3 text-4xl lg:text-6xl font-bold text-white">
              {t("projects.title")}
            </h1>
            <p className="mt-5 text-[#9CA3AF] text-lg">{t("projects.subtitle")}</p>
          </div>
        </Reveal>

        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05} className="mb-5 break-inside-avoid">
              <button
                onClick={() => setOpenIdx(i)}
                className="group relative w-full overflow-hidden rounded-2xl bg-[#082D3B] block text-left"
              >
                <img
                  src={p.image}
                  alt={tr(p.title, lang)}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#009AD9]">
                    {tr(p.category, lang)}
                  </div>
                  <div className="mt-1 text-white font-semibold">{tr(p.title, lang)}</div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md grid place-items-center p-4"
            onClick={() => setOpenIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={projects[openIdx].image}
                alt=""
                className="w-full max-h-[85vh] object-contain rounded-2xl"
              />
              <div className="mt-4 text-center">
                <div className="text-xs text-[#009AD9] uppercase tracking-wider">
                  {tr(projects[openIdx].category, lang)}
                </div>
                <div className="mt-1 text-white font-semibold">
                  {tr(projects[openIdx].title, lang)}
                </div>
              </div>
              <button
                onClick={() => setOpenIdx(null)}
                className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-[#009AD9] text-[#04242F]"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
