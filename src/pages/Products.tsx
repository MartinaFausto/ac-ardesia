import ImageBanner from "../components/ImageBanner";

import sottile from "../assets/imgs/sottile.jpeg";

export default function Products() {
  return (
    <main className="min-h-screen bg-white">
      <ImageBanner
        image={sottile}
        titleKey="products"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
    

      </section>
    </main>
  );
}