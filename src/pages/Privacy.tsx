import { useTranslation } from "react-i18next";

type Section = { title: string; text: string };

/*
  Informativa privacy e cookie (artt. 13-14 GDPR).
  I testi sono nelle traduzioni, alla voce "privacy".
*/
export default function Privacy() {
  const { t } = useTranslation();
  const sections = t("privacy.sections", { returnObjects: true }) as Section[];

  return (
    <main className="min-h-screen bg-white">
      {/* Spazio per l'header fisso, che qui sta su sfondo scuro */}
      <div className="h-20 bg-neutral-950" />

      <section className="mx-auto max-w-3xl px-6 pb-24 pt-16 sm:px-8">
        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-neutral-400 sm:text-xs">
          {t("privacy.eyebrow")}
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
          {t("privacy.title")}
        </h1>
        <p className="mt-4 text-sm text-neutral-500">{t("privacy.updated")}</p>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
                {section.title}
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-neutral-600">
                {section.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
