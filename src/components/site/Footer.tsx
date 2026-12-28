import { Link } from "@tanstack/react-router";
import { useLang, tr } from "@/lib/i18n";
import { api, COMPANY } from "@/lib/data";
import logo from "@/assets/1.png";

export function Footer() {
  const { t, lang } = useLang();
  const services = api.services().slice(0, 5);
  return (
    <footer className="bg-[#030303] border-t border-white/5 text-white/80">
      <div className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="BTS — Business Translations & Service"
                className="h-20 w-36 rounded-lg bg-white p-2 object-contain sm:h-24 sm:w-44"
              />
              <div>
                <div className="text-white font-bold">{COMPANY.name}</div>
                <div className="text-xs text-[#9CA3AF] -mt-0.5">{COMPANY.fullName}</div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
              {t("footer.tagline")}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-[#9CA3AF]">
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                {COMPANY.email}
              </a>
              <a
                href={`https://${COMPANY.website}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                {COMPANY.website}
              </a>
              <span>{COMPANY.address}</span>
              <span>{COMPANY.postalAddress}</span>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">{t("footer.services")}</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-[#9CA3AF] hover:text-white"
                  >
                    {tr(s.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 justify-between text-xs text-[#9CA3AF]">
          <div>
            © {new Date().getFullYear()} {COMPANY.name}. {t("footer.rights")}
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              {t("footer.imprint")}
            </a>
            <a href="#" className="hover:text-white">
              {t("footer.privacy")}
            </a>
            <a href="#" className="hover:text-white">
              {t("footer.agb")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
