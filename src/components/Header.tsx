import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import logo_bianco from "../assets/imgs/logo_bianco.png"

const languages = [
  { code: "it", label: "IT" },
  { code: "en", label: "EN" },
  /*{ code: "es", label: "ES" },
  { code: "pt", label: "PT" },*/
];

export default function Header() {
  const { t } = useTranslation();

  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    setLanguageOpen(false);
  };

  const currentLanguage =
    languages.find((language) => language.code === i18n.language)?.label ?? "IT";

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        transition-all duration-500
        ${
          scrolled
            ? "bg-neutral-950/95 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-semibold tracking-tight text-white"
        >
          <img 
            src={logo_bianco} 
            alt="Ardesia Logo" 
            // Definisci l'altezza qui per controllare la dimensione del logo
            // Le classi Tailwind 'h-8' o 'h-10' sono ottime per un header di h-20
            className="h-10 w-auto object-contain" 
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.home")}
          </Link>

          <Link
            to="/finiture"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.finishings")}
          </Link>

          <Link
            to="/prodotti"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.products")}
          </Link>

          <Link
            to="/contatti"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            {t("header.contacts")}
          </Link>

          {/* Language selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              className="
                flex items-center gap-2
                text-sm font-medium
                text-white
                transition-opacity
                hover:opacity-70
              "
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
              <div
                className="
                  absolute right-0 top-full mt-3
                  min-w-24
                  overflow-hidden
                  rounded-xl
                  bg-white
                  py-1
                  shadow-xl
                "
              >
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={`
                      block w-full px-4 py-2.5
                      text-left text-sm
                      transition-colors
                      ${
                        i18n.language === language.code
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

        {/* Mobile menu */}
        <button
          type="button"
          aria-label="Menu"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden"
        >
          ☰
        </button>
      </div>
    </header>
  );
}