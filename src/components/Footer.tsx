import React from 'react';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-black text-white py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">

        {/* Sinistra */}
        <p className="text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
          © Martina Fausto
        </p>

        {/* Destra: dati dell'azienda */}
        <p className="text-xs text-neutral-400 sm:text-right">
          Cuneo Angiolino & C. · {t('footer.vat')} 00191720994
        </p>

      </div>
    </footer>
  );
};

export default Footer;
