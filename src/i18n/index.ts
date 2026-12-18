import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLanguageFromPath } from "./languages";

import it from "./locales/it.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import pt from "./locales/pt.json";
import de from "./locales/de.json";
import fr from "./locales/fr.json";

i18n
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
      fr: {
        translation: fr,
      },
    },

    // La lingua la decide l'indirizzo della pagina (/de/…, /en/…; senza prefisso = italiano)
    lng: getLanguageFromPath(window.location.pathname),
    // Testi mancanti (es. la privacy in DE/FR/ES/PT): in inglese per gli stranieri, altrimenti italiano
    fallbackLng: { de: ["en"], fr: ["en"], es: ["en"], pt: ["en"], default: ["it"] },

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