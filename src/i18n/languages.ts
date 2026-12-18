/*
  Lingue del sito e indirizzi.

  L'italiano è la lingua principale e non ha prefisso:  /products
  Le altre lingue hanno il loro prefisso:               /de/products, /en/products …

  Così ogni lingua ha un indirizzo suo e Google può indicizzarle tutte.
*/

export const LANGUAGES = [
  { code: "it", label: "IT" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "pt", label: "PT" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "it";

export const SITE_URL = "https://ac-ardesia.vercel.app";

const isLanguage = (value: string): value is LanguageCode =>
  LANGUAGES.some((language) => language.code === value);

/** "it" per "/products", "de" per "/de/products" */
export function getLanguageFromPath(pathname: string): LanguageCode {
  const first = pathname.split("/")[1] ?? "";
  return isLanguage(first) && first !== DEFAULT_LANGUAGE ? first : DEFAULT_LANGUAGE;
}

/** Toglie il prefisso della lingua: "/de/products" → "/products" */
export function stripLanguage(pathname: string): string {
  const language = getLanguageFromPath(pathname);
  if (language === DEFAULT_LANGUAGE) return pathname || "/";
  const rest = pathname.slice(language.length + 1);
  return rest === "" ? "/" : rest;
}

/** Aggiunge il prefisso della lingua: ("/products", "de") → "/de/products" */
export function localizePath(path: string, language: LanguageCode): string {
  if (language === DEFAULT_LANGUAGE) return path;
  return path === "/" ? `/${language}` : `/${language}${path}`;
}
