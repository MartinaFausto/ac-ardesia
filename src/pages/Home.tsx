import ImageBanner from "../components/ImageBanner";
import spacchino from '../assets/imgs/spacchino.jpg';
import TitleTextBlock from "../components/TitleTextBlock";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";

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
        </section>
      </main>
      
      
      {/* altri contenuti */}
    </>
  );
}