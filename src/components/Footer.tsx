import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { getLanguageFromPath, localizePath } from '../i18n/languages';
import { ROUTES } from '../routes/routes';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const privacy = localizePath(ROUTES.PRIVACY, getLanguageFromPath(pathname));

  return (
    <footer className="w-full bg-black text-white pt-8 pb-28 px-6 sm:pb-8 md:px-12">
      {/* Spazio in fondo (mobile) e a destra (desktop) per il bottone WhatsApp fisso */}
      <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center sm:pr-24">

        {/* Sinistra */}
        <p className="text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
          © Martina Fausto
        </p>

        {/* Destra: dati dell'azienda e privacy */}
        <p className="text-xs text-neutral-400 sm:text-right">
          Cuneo Angiolino & C. · {t('footer.vat')} 00191720994 ·{' '}
          <Link to={privacy} className="underline-offset-4 hover:text-white hover:underline">
            {t('privacy.link')}
          </Link>
        </p>

      </div>
    </footer>
  );
};

export default Footer;
