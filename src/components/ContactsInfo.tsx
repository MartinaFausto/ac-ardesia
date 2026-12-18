import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Contacts() {
  const [copied, setCopied] = useState<string | null>(null);
  const { t } = useTranslation();
  const email = "patrizia@ac-ardesia.com";
  const phone = "0185 929983";
  const mobile = "+39 347 860 8559";

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };
  return (
    <>     
          <div className="mt-16 border-t border-neutral-200 pt-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              
              {/* Colonna Recapiti (Email & Tel) */}
              <div className="lg:col-span-7 flex flex-col gap-10">
                
                {/* Email */}
                <div className="group flex flex-col items-start">
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 mb-1">
                    {t('contacts.email')}
                  </span>
                  <button
                    onClick={() => handleCopy(email, "email")}
                    className="flex items-center gap-4 text-2xl font-light tracking-tight text-neutral-900 transition-colors duration-300 hover:text-neutral-500 sm:text-3xl lg:text-4xl text-left cursor-pointer"
                  >
                    <span>{email}</span>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-200 px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {copied === "email" ? `${t("contacts.copied")} ✓` : t("contacts.copy")}
                    </span>
                  </button>
                </div>

                {/* Telefono */}
                <div className="group flex flex-col items-start">
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 mb-1">
                    {t('contacts.telephone')}
                  </span>
                  <button
                    onClick={() => handleCopy(phone, "phone")}
                    className="flex items-center gap-4 text-xl font-light tracking-tight text-neutral-900 transition-colors duration-300 hover:text-neutral-500 sm:text-2xl lg:text-3xl text-left cursor-pointer"
                  >
                    <span>{phone}</span>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-200 px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {copied === "phone" ? `${t("contacts.copied")} ✓` : t("contacts.copy")}
                    </span>
                  </button>
                </div>

                {/* Cellulare */}
                <div className="group flex flex-col items-start">
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 mb-1">
                    {t('contacts.mobile')}
                  </span>
                  <button
                    onClick={() => handleCopy(mobile, "mobile")}
                    className="flex items-center gap-4 text-xl font-light tracking-tight text-neutral-900 transition-colors duration-300 hover:text-neutral-500 sm:text-2xl lg:text-3xl text-left cursor-pointer"
                  >
                    <span>{mobile}</span>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400 border border-neutral-200 px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {copied === "mobile" ? `${t("contacts.copied")} ✓` : t("contacts.copy")}
                    </span>
                  </button>
                </div>

              </div>

              {/* Colonna Sede & Dettagli */}
              <div className="lg:col-span-5 lg:border-l lg:border-neutral-200 lg:pl-12 flex flex-col gap-8 text-sm font-light text-neutral-600 leading-relaxed">
                
                <div className="pt-4 border-neutral-100 flex justify-between items-end">

                    <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 block mb-2">
                      {t('contacts.location')}
                    </span>
                    <p className="font-normal text-neutral-900">Cuneo Angiolino & C.</p>
                    <p>Via Pian degli Alberi, 29</p>
                    <p>16044 Cicagna (GE) - Italia</p>
                    </div>

                    <a
                        href="https://maps.google.com/?cid=3144957807091233010"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-widest text-neutral-900 border-b border-neutral-900 pb-0.5 hover:text-neutral-400 hover:border-neutral-400 transition-colors"
                    >
                        Google Maps ↗
                    </a>
                </div>   

              </div>

            </div>
          </div>
    </>
  );
}