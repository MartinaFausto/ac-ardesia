import { useTranslation } from "react-i18next";

interface TitleTextProps {
  titleKey: string;
}

export default function TitleTextBlock({ titleKey }: TitleTextProps) {
  const { t } = useTranslation();

  return (
    <>
      <h3 className="pt-8 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        {t(`titletextblock.${titleKey}.title`)}
      </h3>

      <p className="mt-4 text-xl text-neutral-600 leading-relaxed">
        {t(`titletextblock.${titleKey}.subtitle`)}
      </p>
    </>
  );
}