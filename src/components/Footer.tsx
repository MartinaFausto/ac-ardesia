import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black text-white py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center">
        
        {/* Sinistra */}
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
          © Martina Fausto
        </p>

        {/* Destra (In attesa dei contenuti) */}
        <div className="text-sm text-neutral-500 italic">
          {/* Qui inserirai i link o i contatti */}
        </div>

      </div>
    </footer>
  );
};

export default Footer;