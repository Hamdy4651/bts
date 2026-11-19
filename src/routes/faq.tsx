import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang, tr } from "@/lib/i18n";
import { api } from "@/lib/data";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ – BTS Business Translations & Service" },
      {
        name: "description",
        content:
          "Answers about BTS services, multilingual communication and technical project support.",
      },
      { property: "og:title", content: "Häufige Fragen" },
      { property: "og:description", content: "Antworten, die Sie wahrscheinlich suchen." },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { t, lang } = useLang();
  const all = api.faqs();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return all;
    return all.filter(
      (f) => tr(f.q, lang).toLowerCase().includes(s) || tr(f.a, lang).toLowerCase().includes(s),
    );
  }, [q, all, lang]);
  const [open, setOpen] = useState<string | null>(all[0]?.id ?? null);

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page max-w-4xl">
        <Reveal>
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#009AD9]">
              {t("faq.eyebrow")}
            </div>
            <h1 className="mt-3 text-4xl lg:text-6xl font-bold text-white">{t("faq.title")}</h1>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("faq.search")}
              maxLength={120}
              className="w-full rounded-xl border border-white/10 bg-[#082D3B] pl-12 pr-4 py-4 text-white placeholder:text-[#9CA3AF] focus:border-[#009AD9] focus:ring-2 focus:ring-[#009AD9]/20 outline-none"
            />
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-white/5 border-y border-white/5">
          {filtered.length === 0 && (
            <div className="py-10 text-center text-[#9CA3AF]">{t("faq.none")}</div>
          )}
          {filtered.map((f) => (
            <div key={f.id}>
              <button
                onClick={() => setOpen(open === f.id ? null : f.id)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-[16px] font-semibold text-white">{tr(f.q, lang)}</span>
                <div
                  className={`grid h-7 w-7 place-items-center rounded-full border border-white/10 text-[#009AD9] transition-transform ${open === f.id ? "rotate-45" : ""}`}
                >
                  +
                </div>
              </button>
              <AnimatePresence initial={false}>
                {open === f.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 text-[15px] text-[#9CA3AF] leading-relaxed">
                      {tr(f.a, lang)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
