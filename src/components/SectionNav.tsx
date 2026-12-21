import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

interface SectionNavItem {
  id: string; // id della sezione nella pagina
  labelKey: string; // chiave di traduzione dell'etichetta
}

interface SectionNavProps {
  items: SectionNavItem[];
}

// Navigazione tra le sezioni di una pagina. Va messa come prima colonna di una griglia
// accanto alle sezioni: resta ferma mentre si scorre e si ferma alla fine dell'ultima sezione.
// - desktop: indice verticale nella colonna di sinistra
// - mobile/tablet: barra orizzontale in alto, sotto l'header
export default function SectionNav({ items }: SectionNavProps) {
  const { t } = useTranslation();

  // Se la pagina si apre su una sezione (/products#design), parte già da quella
  const [activeId, setActiveId] = useState(() => {
    const fromHash = window.location.hash.slice(1);
    return items.some((item) => item.id === fromHash) ? fromHash : items[0]?.id;
  });

  useEffect(() => {
    const handleScroll = () => {
      // Sezione attiva: l'ultima il cui inizio ha superato il 40% dello schermo
      let current = items[0]?.id;
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = item.id;
        }
      }
      // In fondo alla pagina l'ultima sezione può non salire fino a lì: è comunque quella attiva
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = items[items.length - 1]?.id;

      setActiveId(current);
    };

    // Ricontrolla dopo il salto alla sezione fatto all'apertura della pagina
    const timer = window.setTimeout(handleScroll, 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [items]);

  // Su mobile, se le voci non stanno tutte nella barra, porta in vista quella attiva
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;

    const activeButton = list.querySelector<HTMLElement>('[aria-current="true"]');
    if (!activeButton) return;

    const target =
      activeButton.offsetLeft - (list.clientWidth - activeButton.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [activeId]);

  const scrollToSection = (id: string) => {
    setActiveId(id); // evidenziata subito, senza aspettare la fine dello scorrimento
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label={t("products.nav.label")}
      className="
        sticky top-20 z-30 -mx-6 min-w-0 self-start border-b border-neutral-200 bg-white/95 px-6 backdrop-blur-md sm:-mx-8 sm:px-8
        lg:top-28 lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-10 lg:backdrop-blur-none
      "
    >
      <ul
        ref={listRef}
        className="relative flex justify-between gap-4 overflow-x-auto [scrollbar-width:none] sm:justify-start sm:gap-6 lg:flex-col lg:gap-4 lg:overflow-visible"
      >
        {items.map((item, index) => {
          const active = activeId === item.id;

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={active ? "true" : undefined}
                className={`
                  group flex items-center gap-3 whitespace-nowrap border-b-2 py-4 transition-colors
                  lg:border-0 lg:py-0
                  ${
                    active
                      ? "border-neutral-900 text-neutral-900"
                      : "border-transparent text-neutral-400 hover:text-neutral-700"
                  }
                `}
              >
                <span
                  className={`
                    hidden h-px transition-all duration-300 lg:block
                    ${active ? "w-8 bg-neutral-900" : "w-4 bg-neutral-300 group-hover:w-6"}
                  `}
                />
                {/* testo negli span: index.css imposta "font: inherit" su tutti i button */}
                <span className="hidden text-xs font-medium tracking-[0.2em] lg:inline">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.15em] sm:text-xs sm:tracking-[0.2em]">
                  {t(item.labelKey)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
