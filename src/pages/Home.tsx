import ImageBanner from "../components/ImageBanner";
import spacchino from '../assets/imgs/spacchino.jpg';
import lavagnine from "../assets/imgs/lavagnine.png";
import TitleTextBlock from "../components/TitleTextBlock";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import BulletPoints from "../components/BulletPoints";
import { motivations } from "../data/motivations";

export default function Home() {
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

          <TitleTextBlock
            titleKey="home"
          />

          {/* Perché scegliere l'ardesia ligure (ex pagina "Perché noi") */}
          <div className="mt-24">
            <BoldTextTitleBlock
              titleKey="why"
            />

            <BulletPoints items={motivations} />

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
