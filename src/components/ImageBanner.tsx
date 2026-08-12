import { useTranslation } from "react-i18next";

interface ImageBannerProps {
  image: string;
  titleKey: string; // es: "finishes" oppure "home"
  altKey?: string;
}

export default function ImageBanner({
  image,
  titleKey,
  altKey = "",
}: ImageBannerProps) {
  const { t } = useTranslation();

  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden md:h-[75vh]">
      {/* Background */}
      <img
        src={image}
        alt={altKey ? t(`banner.${altKey}`) : ""}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl text-center text-white sm:text-left">
            
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] sm:text-sm">
               {t(`banner.${titleKey}.subtitle`)}
            </p>

            <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              {t(`banner.${titleKey}.title`)}
            </h1>

          </div>
        </div>
      </div>
    </section>
  );
}