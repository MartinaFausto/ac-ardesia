import { useTranslation } from "react-i18next";
import mostra from "../assets/imgs/arte/mostra-festa.jpg";
import lampadaSpenta from "../assets/imgs/arte/lampada-festa-spenta.jpg";
import lampada from "../assets/imgs/arte/lampada-festa.jpg";
import lampadaPala from "../assets/imgs/arte/lampada-festa-pala.jpg";
import lampadaColori from "../assets/imgs/arte/lampada-festa-colori.jpg";

const ARTIST_URL = "https://www.arte-nella-materia.com/";
const ARTIST_INSTAGRAM = "https://www.instagram.com/filibertomariafesta/";

// Le opere, nell'ordine in cui compaiono. "contain" = foto su sfondo bianco, da non ritagliare.
const WORKS = [
  { src: lampadaSpenta, altKey: "artist.altOff", fit: "object-contain bg-white" },
  { src: lampada, altKey: "artist.alt", fit: "object-cover" },
  { src: lampadaPala, altKey: "artist.altTall", fit: "object-contain bg-white" },
  { src: lampadaColori, altKey: "artist.altColors", fit: "object-contain bg-neutral-950" },
];

/*
  Lampade in ardesia dell'artista Filiberto Maria Festa, in fondo alla
  sezione Design di Prodotti. Pubblicate con il suo permesso.
*/
export default function ArtistLamps() {
  const { t } = useTranslation();

  return (
    <div className="mt-8 bg-neutral-50">
      {/* Le sculture luminose in mostra */}
      <img
        src={mostra}
        alt={t("artist.altExhibition")}
        loading="lazy"
        decoding="async"
        className="aspect-[16/9] w-full object-cover"
      />

      <div className="p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
            {t("artist.eyebrow")}
          </p>
          <h3 className="pt-3 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            {t("artist.title")}
          </h3>
          <p className="pt-4 text-base leading-relaxed text-neutral-600">{t("artist.text")}</p>
        </div>

        {/* Le singole opere */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {WORKS.map((work) => (
            <img
              key={work.src}
              src={work.src}
              alt={t(work.altKey)}
              loading="lazy"
              decoding="async"
              className={`aspect-[4/5] w-full min-w-0 ${work.fit}`}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            {t("artist.credit")}
          </p>
          <a
            href={ARTIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-widest text-neutral-900 underline-offset-4 hover:underline"
          >
            arte-nella-materia.com ↗
          </a>
          <a
            href={ARTIST_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-widest text-neutral-900 underline-offset-4 hover:underline"
          >
            Instagram ↗
          </a>
        </div>
      </div>
    </div>
  );
}
