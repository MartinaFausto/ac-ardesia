import ImageBanner from "../components/ImageBanner";

import sottile from "../assets/imgs/sottile.jpeg";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";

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

      </section>
    </main>
  );
}