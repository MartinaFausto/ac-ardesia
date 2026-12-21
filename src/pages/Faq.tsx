import { useTranslation } from "react-i18next";
import ImageBanner from "../components/ImageBanner";
import cava from "../assets/imgs/cava.jpg";

type FaqItem = { q: string; a: string };

/*
  Domande frequenti. I testi sono nelle traduzioni, alla voce "faq".
  Le risposte sono nella pagina anche quando sono chiuse, così Google e
  gli assistenti AI le leggono; i dati strutturati FAQPage le descrivono.
*/
export default function Faq() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as FaqItem[];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main className="min-h-screen bg-white">
      <ImageBanner image={cava} titleKey="faq" />

      <section className="mx-auto max-w-3xl px-6 pb-24 pt-16 sm:px-8">
        <p className="text-lg leading-relaxed text-neutral-600">{t("faq.intro")}</p>

        <div className="mt-12 border-t border-neutral-200">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-neutral-200">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h2 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
                  {item.q}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-1 text-2xl font-light leading-none text-neutral-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-base leading-relaxed text-neutral-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </main>
  );
}
