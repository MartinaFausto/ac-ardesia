import ImageBanner from "../components/ImageBanner";
import spacchino from '../assets/imgs/spacchino.jpg';
import lavagnine from "../assets/imgs/lavagnine.png";
import TitleTextBlock from "../components/TitleTextBlock";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import fondatore from "../assets/imgs/fondatore.jpg";
import GoogleReviews from "../components/GoogleReviews";
import HomeServices from "../components/HomeServices";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <main className="min-h-screen bg-white">
        <ImageBanner
          image={spacchino}
          titleKey="home"
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">

          <BoldTextTitleBlock
            titleKey="home"
          />

          {/* La storia accanto al ritratto del fondatore */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <TitleTextBlock
                titleKey="home"
              />
            </div>

            <figure className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <img
                src={fondatore}
                alt={t("home.founder")}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="mt-4 border-t border-neutral-200 pt-3 text-[11px] font-medium uppercase tracking-[0.25em] text-neutral-500">
                {t("home.founder")}
              </figcaption>
            </figure>
          </div>

          {/* Cosa facciamo: rimanda alle sezioni della pagina Prodotti */}

          <HomeServices />


          {/* Recensioni Google, sotto la storia e il ritratto del fondatore */}
          <GoogleReviews />

          {/* Storia dell'ardesia ligure: le lavagnine e il porto di Lavagna */}
          <div className="mt-24">
            <TitleTextBlock
              titleKey="why"
            />

            <img
              src={lavagnine}
              alt=""
              className="mx-auto my-20 h-[450px] w-full object-cover object-center"
            />
          </div>
        </section>
      </main>
    </>
  );
}
