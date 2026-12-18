import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import it from "./locales/it.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import pt from "./locales/pt.json";
import de from "./locales/de.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      it: {
        translation: it,
      },
      en: {
        translation: en,
      },
      es: {
        translation: es,
      },
      pt: {
        translation: pt,
      },
      de: {
        translation: de,
      },
    },

    fallbackLng: "it",

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

// Tiene aggiornato <html lang> sulla lingua attiva (utile per Google e per i lettori di schermo)
const setHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.split("-")[0];
};
setHtmlLang(i18n.resolvedLanguage ?? "it");
i18n.on("languageChanged", setHtmlLang);

export default i18n;