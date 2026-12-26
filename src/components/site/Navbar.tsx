import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang, type Lang } from "@/lib/i18n";
import logo from "@/assets/1.png";

export function Navbar() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/services", label: t("nav.services") },
    { to: "/about", label: t("nav.about") },
    { to: "/projects", label: t("nav.projects") },
    { to: "/faq", label: t("nav.faq") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${scrolled ? "bg-[#04242F]/85 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="container-page flex h-16 lg:h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="BTS — Business Translations & Service"
            className="h-12 w-32 rounded-md bg-white p-1.5 object-contain transition-transform group-hover:scale-105 lg:h-14 lg:w-40"
          />
          <div className="leading-tight">
            <div className="text-[14px] lg:text-[15px] font-bold text-white">BTS</div>
            <div className="text-[10px] lg:text-[11px] text-[#9CA3AF] -mt-0.5">
              Business Translations & Service
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-[#588505]" }}
              className="text-sm text-white/80 hover:text-white transition-colors relative"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LangSwitcher lang={lang} setLang={setLang} />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-[#588505] to-[#456B04] px-4 py-2.5 text-sm font-semibold text-[#04242F] hover:shadow-[0_12px_32px_-8px_rgba(88,133,5,0.55)] transition-shadow"
          >
            {t("nav.cta")}
          </Link>
        </div>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/5 bg-[#04242F]">
          <div className="container-page py-5 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-[#588505]" }}
                className="text-base text-white/85 py-3 border-b border-white/5"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-4">
              <LangSwitcher lang={lang} setLang={setLang} />
            </div>
            <Link
              to="/contact"
              className="mt-4 rounded-lg bg-gradient-to-br from-[#588505] to-[#456B04] px-4 py-3.5 text-sm font-semibold text-[#04242F] text-center"
            >
              {t("nav.cta")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 text-xs font-semibold">
      {(["de", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1.5 rounded-full transition-colors ${lang === l ? "bg-[#588505] text-[#04242F]" : "text-white/70 hover:text-white"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
