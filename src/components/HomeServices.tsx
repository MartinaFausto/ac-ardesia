import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { getLanguageFromPath, localizePath } from "../i18n/languages";
import { ROUTES } from "../routes/routes";
import { productSections } from "../data/products";

/*
  "Cosa facciamo" in Home: una riga di testo per ogni sezione della pagina
  Prodotti, con il link che porta dritto a quella sezione (/products#roofs).
*/
export default function HomeServices() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  // In Home solo le 4 lavorazioni principali (non la sezione Design)
  const sections = productSections.filter((section) => section.id !== "design");
  const products = localizePath(ROUTES.PRODUCTS, getLanguageFromPath(pathname));

  return (
    <section className="mt-24">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-neutral-500">
        {t("home.services.eyebrow")}
      </p>
      <h2 className="max-w-4xl text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        {t("home.services.title")}
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((section, index) => (
          <Link
            key={section.id}
            to={`${products}#${section.id}`}
            className="group flex min-w-0 flex-col bg-white p-6 transition-colors hover:bg-neutral-50 sm:p-8"
          >
            <span className="text-xs font-medium tracking-[0.2em] text-neutral-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-900">
              {t(section.labelKey)}
            </h3>
            <p className="mt-3 flex-1 text-base leading-relaxed text-neutral-600">
              {t(`home.services.${section.id}`)}
            </p>
            <span className="mt-6 text-xs font-medium uppercase tracking-widest text-neutral-900">
              {t("home.services.more")}{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
