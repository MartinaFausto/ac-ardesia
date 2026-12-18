import { useTranslation } from "react-i18next";

// Numero di cellulare in formato internazionale, senza "+" né spazi (richiesto da wa.me)
const WHATSAPP_NUMBER = "393478608559";

/*
  Bottone WhatsApp fisso in basso a destra.
  Apre la chat con un messaggio già scritto nella lingua del sito;
  il visitatore può modificarlo prima di inviarlo.
*/
export default function WhatsAppButton() {
  const { t } = useTranslation();
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("whatsapp.message"))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.label")}
      title={t("whatsapp.label")}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-8 sm:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C9.38 3 3.99 8.39 3.99 15.014c0 2.117.553 4.186 1.604 6.008L3.9 27.2l6.33-1.66a12.02 12.02 0 0 0 5.77 1.47h.005c6.623 0 12.013-5.39 12.013-12.013C28.018 8.39 22.628 3 16.004 3zm0 21.977h-.004a9.97 9.97 0 0 1-5.08-1.39l-.364-.217-3.757.985 1.003-3.662-.237-.376a9.94 9.94 0 0 1-1.524-5.303c0-5.502 4.477-9.979 9.983-9.979 2.666 0 5.172 1.04 7.057 2.926a9.91 9.91 0 0 1 2.92 7.058c-.002 5.503-4.479 9.958-9.997 9.958zm5.473-7.466c-.3-.15-1.774-.875-2.049-.975-.275-.1-.475-.15-.675.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.266-.467-2.411-1.488-.891-.795-1.493-1.777-1.668-2.077-.175-.3-.019-.462.131-.611.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.585-.491-.506-.675-.515l-.575-.01c-.2 0-.525.075-.8.375-.275.3-1.05 1.026-1.05 2.501 0 1.475 1.075 2.9 1.225 3.1.15.2 2.116 3.231 5.127 4.531.716.309 1.275.494 1.711.632.719.229 1.373.196 1.89.119.577-.086 1.774-.725 2.024-1.425.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35z" />
      </svg>
    </a>
  );
}
