import ImageBanner from "../components/ImageBanner";
import tegole_ardesia from "../assets/imgs/tegole_ardesia.jpg";
import BoldTextTitleBlock from "../components/BoldTextTitleBlock";
import TitleTextBlock from "../components/TitleTextBlock";
import SectionNav from "../components/SectionNav";
import Gallery from "../components/Gallery";
import ArtistLamps from "../components/ArtistLamps";
import {
  productSections,
  roofImages,
  floorImages,
  stairImages,
  objectImages,
} from "../data/products";

export default function Products() {
  return (
    <main className="min-h-screen bg-white">
      <ImageBanner
        image={tegole_ardesia}
        titleKey="products"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
        <BoldTextTitleBlock
          titleKey="products"
        />

        {/* Navigazione laterale + sezioni */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-x-12">
          <SectionNav items={productSections} />

          <div className="min-w-0">
            {/* Coperture per tetti */}
            <div id="roofs" className="scroll-mt-36 lg:scroll-mt-24">
              <TitleTextBlock
                titleKey="roofs"
              />

              <div className="mt-8">
                <Gallery
                  images={roofImages}
                  altKey="gallery.roofsAlt"
                  landscape
                />
              </div>
            </div>

            {/* Pavimenti */}
            <div id="floors" className="scroll-mt-36 lg:scroll-mt-24">
              <TitleTextBlock
                titleKey="floors"
              />

              <div className="mt-8">
                <Gallery
                  images={floorImages}
                  altKey="gallery.floorsAlt"
                  landscape
                />
              </div>
            </div>

            {/* Scale */}
            <div id="stairs" className="scroll-mt-36 lg:scroll-mt-24">
              <TitleTextBlock
                titleKey="stairs"
              />

              <div className="mt-8">
                <Gallery
                  images={stairImages}
                  altKey="gallery.stairsAlt"
                  landscape
                />
              </div>
            </div>

            {/* Oggettistica */}
            <div id="objects" className="scroll-mt-36 lg:scroll-mt-24">
              <TitleTextBlock
                titleKey="objects"
              />

              <div className="mt-8">
                <Gallery
                  images={objectImages}
                  altKey="gallery.objectsAlt"
                />
              </div>

            </div>

            {/* Design: le lampade in ardesia dell'artista Filiberto Maria Festa */}
            <div id="design" className="scroll-mt-36 lg:scroll-mt-24">
              <TitleTextBlock
                titleKey="design"
              />

              <ArtistLamps />
            </div>
          </div>
        </div>

        <TitleTextBlock
          titleKey="products"
        />
      </section>
    </main>
  );
}
