import ImageBanner from "../components/ImageBanner";
import lavagnine from "../assets/imgs/lavagnine.png";
import sottile from "../assets/imgs/sottile.jpeg";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import BulletPoints from "../components/BulletPoints";
import TitleTextBlock from "../components/TitleTextBlock";

export default function Why() {
  return (
    <main className="min-h-screen bg-white">
      <ImageBanner
        image={sottile}
        titleKey="why"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
        <BoldTextTitleBlock
            titleKey="why"
        />

        <BulletPoints />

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