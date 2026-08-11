import { useTranslation } from "react-i18next";

interface BoldTextTitleProps {
  titleKey: string;
}

export default function BoldTextTitleBlock({ titleKey }: BoldTextTitleProps) {
  const { t } = useTranslation();

  return (
    <>
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-neutral-500">
          {t(`boldtexttitleblock.${titleKey}.title`)}
        </p>

        <h2 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
          {t(`boldtexttitleblock.${titleKey}.subtitle`)}
        </h2>
    </>
  );
}