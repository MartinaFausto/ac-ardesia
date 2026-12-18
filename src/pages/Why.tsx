import ImageBanner from "../components/ImageBanner";
import lavagnine from "../assets/imgs/lavagnine.png";
import tavolo_giardino from "../assets/imgs/tavolo_giardino.jpg";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import BulletPoints from "../components/BulletPoints";
import TitleTextBlock from "../components/TitleTextBlock";
import { motivations } from "../data/motivations";

export default function Why() {
  return (
    <main className="min-h-screen bg-white">
      <ImageBanner
        image={tavolo_giardino}
        titleKey="why"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
        <BoldTextTitleBlock
            titleKey="why"
        />

        <BulletPoints items={motivations} />

        <TitleTextBlock
            titleKey="why"
        />

        <img
            src={lavagnine}
           className="mx-auto my-20 h-[450px] w-full object-cover object-center"
        />

      </section>
    </main>
  );
}