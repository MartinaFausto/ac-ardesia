import { useTranslation } from "react-i18next";
import {
  GOOGLE_REVIEWS_URL,
  reviews,
  reviewsSummary,
  type Review,
} from "../data/reviews";

// I quattro colori di Google: blu, rosso, giallo, verde
const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];
const GOOGLE_STAR = "#FBBC04";

function GoogleLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-label={`${rating} / 5`} className="tracking-[0.15em]">
      <span style={{ color: GOOGLE_STAR }}>{"★".repeat(full)}</span>
      <span className="text-neutral-200">{"★".repeat(5 - full)}</span>
    </span>
  );
}

function ReviewCard({
  review,
  language,
  color,
}: {
  review: Review;
  language: string;
  color: string;
}) {
  const date = new Intl.DateTimeFormat(language, {
    month: "long",
    year: "numeric",
  }).format(new Date(review.date));

  return (
    <figure
      className="flex h-full flex-col border-t-2 pt-6"
      style={{ borderColor: color }}
    >
      <Stars rating={review.rating} />

      <blockquote className="mt-4 flex-1 whitespace-pre-line text-base leading-relaxed text-neutral-600">
        “{review.text}”
      </blockquote>

      <figcaption className="mt-6 flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          {/* Iniziale nel cerchio colorato, come nelle recensioni di Google */}
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium text-white"
            style={{ backgroundColor: color }}
          >
            {review.author.charAt(0).toUpperCase()}
          </span>
          <span className="text-sm font-medium text-neutral-900">{review.author}</span>
        </span>
        <span className="text-xs text-neutral-400">{date}</span>
      </figcaption>
    </figure>
  );
}

export default function GoogleReviews() {
  const { t, i18n } = useTranslation();

  if (reviews.length === 0) return null;

  const language = i18n.resolvedLanguage ?? "it";
  const rating = reviewsSummary.rating.toLocaleString(language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  // Le più recenti per prime
  const latest = [...reviews].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="mt-24">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 sm:text-xs">
            <GoogleLogo />
            {t("reviews.eyebrow")}
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {t("reviews.title")}
          </h2>
        </div>

        {reviewsSummary.total > 0 && (
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-light text-neutral-900">{rating}</span>
            <div className="flex flex-col text-sm">
              <Stars rating={reviewsSummary.rating} />
              <span className="text-neutral-500">
                {t("reviews.count", { count: reviewsSummary.total })}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {latest.map((review, index) => (
          <ReviewCard
            key={`${review.author}-${review.date}`}
            review={review}
            language={language}
            color={GOOGLE_COLORS[index % GOOGLE_COLORS.length]}
          />
        ))}
      </div>

      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 border-b border-[#4285F4] pb-0.5 text-xs uppercase tracking-widest text-[#4285F4] transition-colors hover:border-[#1a5fd0] hover:text-[#1a5fd0]"
      >
        <GoogleLogo className="h-3.5 w-3.5" />
        {t("reviews.readAll")} ↗
      </a>
    </section>
  );
}
