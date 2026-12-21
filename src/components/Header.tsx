import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import logo_bianco from "../assets/imgs/logo_bianco.png";
import { ROUTES } from "../routes/routes";
import {
  LANGUAGES as languages,
  localizePath,
  stripLanguage,
  getLanguageFromPath,
  type LanguageCode,
} from "../i18n/languages";

export default function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Lingua attuale, presa dall'indirizzo, e link che restano nella stessa lingua
  const activeLanguage = getLanguageFromPath(pathname);
  const to = (path: string) => localizePath(path, activeLanguage);

  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Blocca lo scroll del body quando il menu mobile è aperto
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  // Cambiare lingua porta alla stessa pagina nell'altra lingua: /products → /de/products
  const changeLanguage = (language: LanguageCode) => {
    i18n.changeLanguage(language);
    navigate(localizePath(stripLanguage(pathname), language));
    setLanguageOpen(false);
    setMobileMenuOpen(false);
  };

  const currentLanguage =
    languages.find((language) => language.code === activeLanguage)?.label ?? "IT";

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        transition-[background-color,box-shadow] duration-500
        ${
          scrolled || mobileMenuOpen
            ? "bg-neutral-950/95 shadow-lg md:backdrop-blur-md"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12 relative z-50">
        {/* Logo */}
        <Link
          to={to(ROUTES.HOME)}
          onClick={() => setMobileMenuOpen(false)}
          className="text-xl font-semibold tracking-tight text-white"
        >
          <img 
            src={logo_bianco} 
            alt="Ardesia Logo" 
            className="h-10 w-auto object-contain" 
          />
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to={to(ROUTES.HOME)}
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.home")}
          </Link>


          <Link
            to={to(ROUTES.FINISHES)}
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.finishings")}
          </Link>

          <Link
            to={to(ROUTES.PRODUCTS)}
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.products")}
          </Link>

          <Link
            to={to(ROUTES.FAQ)}
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.faq")}
          </Link>


          <Link
            to={to(ROUTES.CONTACTS)}
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.contacts")}
          </Link>

          {/* Language selector Desktop */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              className="flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-70"
            >
              {currentLanguage}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={`h-4 w-4 transition-transform ${
                  languageOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>

            {languageOpen && (
              <div className="absolute right-0 top-full mt-3 min-w-24 overflow-hidden rounded-xl bg-white py-1 shadow-xl">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={`
                      block w-full px-4 py-2.5 text-left text-sm transition-colors
                      ${
                        activeLanguage === language.code
                          ? "bg-neutral-100 font-medium text-neutral-950"
                          : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                      }
                    `}
                  >
                    {language.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile menu Button */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center text-white md:hidden text-2xl focus:outline-none"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Overlay completamete fisso */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 h-screen w-screen bg-neutral-950/98 backdrop-blur-xl md:hidden z-40 flex flex-col justify-between px-8 pt-28 pb-12 transition-all duration-300 overflow-y-auto">
          <nav className="flex flex-col gap-6 text-xl font-light text-white">
            <Link
              to={to(ROUTES.HOME)}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-neutral-800/80 pb-4 hover:text-neutral-400 transition-colors"
            >
              {t("header.home")}
            </Link>


            <Link
              to={to(ROUTES.FINISHES)}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-neutral-800/80 pb-4 hover:text-neutral-400 transition-colors"
            >
              {t("header.finishings")}
            </Link>

            <Link
              to={to(ROUTES.PRODUCTS)}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-neutral-800/80 pb-4 hover:text-neutral-400 transition-colors"
            >
              {t("header.products")}
            </Link>

            <Link
              to={to(ROUTES.FAQ)}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-neutral-800/80 pb-4 hover:text-neutral-400 transition-colors"
            >
              {t("header.faq")}
            </Link>


            <Link
              to={to(ROUTES.CONTACTS)}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-neutral-800/80 pb-4 hover:text-neutral-400 transition-colors"
            >
              {t("header.contacts")}
            </Link>
          </nav>

        {/* Cambio Lingua Mobile */}
        <div className="pt-8 border-t border-neutral-800/80 flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-neutral-500">
            {t("header.language")}
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              className="flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-70"
            >
              {currentLanguage}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={`h-4 w-4 transition-transform ${
                  languageOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>

            {languageOpen && (
              <div className="absolute right-0 bottom-full mb-3 min-w-24 overflow-hidden rounded-xl bg-white py-1 shadow-xl">
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={`
                      block w-full px-4 py-2.5 text-left text-sm transition-colors
                      ${
                        activeLanguage === language.code
                          ? "bg-neutral-100 font-medium text-neutral-950"
                          : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                      }
                    `}
                  >
                    {language.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      )}
    </header>
  );
}