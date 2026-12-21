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

// Pagina → chiave dei testi "seo.<chiave>" nelle traduzioni
const SEO_KEYS: Record<string, string> = {
  "/": "home",
  "/finishes": "finishes",
  "/products": "products",
  "/faq": "faq",
  "/contacts": "contacts",
  "/privacy": "privacy",
};

// Codici lingua+paese per l'anteprima di condivisione (og:locale)
const OG_LOCALES: Record<LanguageCode, string> = {
  it: "it_IT",
  en: "en_GB",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  pt: "pt_PT",
};

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

// Titolo della scheda e descrizione mostrati da Google, nella lingua della pagina
function updateHeadMeta(pathname: string, language: LanguageCode) {
  const key = SEO_KEYS[stripLanguage(pathname)] ?? "home";
  const title = i18n.t(`seo.${key}.title`, { lng: language });
  const description = i18n.t(`seo.${key}.description`, { lng: language });

  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", SITE_URL + pathname);
  setMeta("property", "og:locale", OG_LOCALES[language]);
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
    updateHeadMeta(pathname, language);
  }, [pathname, language]);

  return <Outlet />;
}
