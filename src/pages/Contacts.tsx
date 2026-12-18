import ImageBanner from "../components/ImageBanner";
import lastra_spacco from "../assets/imgs/lastra_spacco.jpg";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import ContactsInfo from "../components/ContactsInfo";
import TitleTextBlock from "../components/TitleTextBlock";

export default function Contacts() {
  return (
    <>     
      <main className="min-h-screen bg-white">
        <ImageBanner
          image={lastra_spacco}
          titleKey="contacts"
        />

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
          
          <BoldTextTitleBlock
            titleKey="contacts"
          />

          <TitleTextBlock
            titleKey="contacts"
          />

          <ContactsInfo/>

        </section>
      </main>
    </>
  );
}