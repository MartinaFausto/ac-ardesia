import ImageBanner from "../components/ImageBanner";
import FinishCard from "../components/FinishesCard";

import tavolo_giardino from "../assets/imgs/tavolo_giardino.jpg";
import { finishes } from "../data/finishes";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import TitleTextBlock from "../components/TitleTextBlock";

export default function Finishing() {
  return (
    <main className="min-h-screen bg-white">
      <ImageBanner
        image={tavolo_giardino}
        titleKey="finishings"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">

        <BoldTextTitleBlock
          titleKey="finishings"
        />

        <TitleTextBlock
          titleKey="finishings"
        />

        <br/>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map((finish) => (
            <FinishCard
              key={finish.id}
              image={finish.image}
              id={finish.id}
            />
          ))}
        </div>
      </section>
    </main>
  );
}