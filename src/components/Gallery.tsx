import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export interface GalleryImage {
  src: string;
  captionKey?: string; // chiave di traduzione del titoletto (facoltativo)
  descriptionKey?: string; // chiave di traduzione della descrizione (facoltativa)
}

interface GalleryProps {
  images: GalleryImage[];
  altKey: string; // chiave di traduzione per il testo alternativo delle foto senza titoletto
  initialCount?: number; // quante foto mostrare prima di "Mostra tutte"
  landscape?: boolean; // foto orizzontali (4:3) invece che quadrate, una per riga su cellulare
}

// Galleria a griglia: al clic la foto si apre a schermo intero,
// con frecce (o tastiera / scorrimento col dito) per passare alle altre.
export default function Gallery({
  images,
  altKey,
  initialCount = 6,
  landscape = false,
}: GalleryProps) {
  const { t, i18n } = useTranslation();

  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = images.length;
  const visibleImages = showAll ? images : images.slice(0, initialCount);
  const isOpen = openIndex !== null;

  const close = () => setOpenIndex(null);
  const showPrevious = () =>
    setOpenIndex((index) => (index === null ? null : (index - 1 + total) % total));
  const showNext = () =>
    setOpenIndex((index) => (index === null ? null : (index + 1) % total));

  // Tastiera e blocco dello scroll della pagina mentre la foto è aperta
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowLeft")
        setOpenIndex((index) => (index === null ? null : (index - 1 + total) % total));
      if (event.key === "ArrowRight")
        setOpenIndex((index) => (index === null ? null : (index + 1) % total));
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, total]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 50) showPrevious();
    if (deltaX < -50) showNext();
    touchStartX.current = null;
  };

  // Titoletto della foto: vuoto se la traduzione non esiste
  const caption = (index: number) => {
    const key = images[index].captionKey;
    return key && i18n.exists(key) ? t(key) : "";
  };

  // Descrizione della foto: vuota se la traduzione non esiste
  const description = (index: number) => {
    const key = images[index].descriptionKey;
    return key && i18n.exists(key) ? t(key) : "";
  };

  const altText = (index: number) =>
    caption(index) || t(altKey, { current: index + 1, total });

  return (
    <>
      {/* Griglia */}
      <div
        className={`grid gap-3 sm:gap-4 ${landscape ? "grid-cols-1" : "grid-cols-2"} ${
          total <= 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
        }`}
      >
        {visibleImages.map((image, index) => {
          const hasDescription = description(index) !== "";

          return (
            <figure key={image.src}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className={`
                  group relative block w-full overflow-hidden bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900
                  ${landscape ? "aspect-[4/3]" : "aspect-square"}
                `}
              >
                <img
                  src={image.src}
                  alt={altText(index)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Titoletto sulla foto */}
                {caption(index) && (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 text-left text-[11px] font-medium uppercase tracking-[0.15em] text-white sm:px-4 sm:pb-4 sm:text-xs sm:tracking-[0.2em]">
                    {caption(index)}
                  </span>
                )}
              </button>

              {/* Descrizione sotto la foto */}
              {hasDescription && (
                <figcaption className="pt-3">
                  <p className="text-base leading-relaxed text-neutral-500">
                    {description(index)}
                  </p>
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {total > initialCount && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="border border-neutral-900 px-6 py-3 text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            {/* testo in uno span: index.css imposta "font: inherit" su tutti i button */}
            <span className="text-xs font-medium uppercase tracking-[0.2em]">
              {showAll
                ? t("gallery.showLess")
                : t("gallery.showAll", { total })}
            </span>
          </button>
        </div>
      )}

      {/* Foto a schermo intero */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={altText(openIndex)}
          onClick={close}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/95 backdrop-blur-sm"
        >
          <img
            src={images[openIndex].src}
            alt={altText(openIndex)}
            onClick={(event) => event.stopPropagation()}
            className="mb-10 max-h-[78dvh] max-w-[92vw] object-contain shadow-2xl"
          />

          {/* Chiudi */}
          <button
            type="button"
            aria-label={t("gallery.close")}
            onClick={close}
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center text-white/80 transition-colors hover:text-white sm:right-6 sm:top-6"
          >
            <span className="text-2xl">✕</span>
          </button>

          {/* Titoletto e contatore */}
          <div className="absolute inset-x-0 bottom-5 px-16 text-center">
            {caption(openIndex) && (
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-white">
                {caption(openIndex)}
              </p>
            )}
            {description(openIndex) && (
              <p className="mx-auto mb-2 hidden max-w-2xl text-sm leading-relaxed text-white/70 sm:block">
                {description(openIndex)}
              </p>
            )}
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">
              {openIndex + 1} / {total}
            </p>
          </div>

          {/* Frecce (su cellulare si scorre col dito) */}
          <button
            type="button"
            aria-label={t("gallery.previous")}
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white sm:flex md:left-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>

          <button
            type="button"
            aria-label={t("gallery.next")}
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-white/70 transition-colors hover:text-white sm:flex md:right-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
