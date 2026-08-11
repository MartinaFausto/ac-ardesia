import { useTranslation } from "react-i18next";

interface FinishCardProps {
  image: string;
  id: string;
}

export default function FinishesCard({
  image,
  id,
}: FinishCardProps) {
  const { t } = useTranslation();

  return (
    <article className="group overflow-hidden rounded-none bg-neutral-950">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={t(`finish.${id}.title`)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="p-6 sm:p-7">
        <h2 className="!text-white text-2xl font-semibold tracking-tight sm:text-3xl">
          {t(`finish.${id}.title`)}
        </h2>

        <p className="mt-3 text-sm leading-6 text-white/70 sm:text-base">
          {t(`finish.${id}.description`)}
        </p>
      </div>
    </article>
  );
}