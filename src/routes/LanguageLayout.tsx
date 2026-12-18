import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import i18n from "../i18n";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  SITE_URL,
  localizePath,
  stripLanguage,
  type LanguageCode,
} from "../i18n/languages";

// Mette in <head> l'indirizzo "ufficiale" della pagina (canonical) e le sue
// versioni nelle altre lingue (hreflang), così Google le collega tra loro
// invece di considerarle copie.
function updateHeadLinks(pathname: string, language: LanguageCode) {
  document.head
    .querySelectorAll("link[data-seo]")
    .forEach((link) => link.remove());

  const addLink = (attributes: Record<string, string>) => {
    const link = document.createElement("link");
    link.setAttribute("data-seo", "");
    Object.entries(attributes).forEach(([name, value]) =>
      link.setAttribute(name, value),
    );
    document.head.appendChild(link);
  };

  const page = stripLanguage(pathname);
  const url = (code: LanguageCode) => SITE_URL + localizePath(page, code);

  addLink({ rel: "canonical", href: url(language) });
  LANGUAGES.forEach(({ code }) =>
    addLink({ rel: "alternate", hreflang: code, href: url(code) }),
  );
  addLink({ rel: "alternate", hreflang: "x-default", href: url(DEFAULT_LANGUAGE) });
}

type LanguageLayoutProps = {
  language: LanguageCode;
};

export default function LanguageLayout({ language }: LanguageLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (i18n.resolvedLanguage !== language) {
      i18n.changeLanguage(language);
    }
  }, [language]);

  useEffect(() => {
    updateHeadLinks(pathname, language);
  }, [pathname, language]);

  return <Outlet />;
}
