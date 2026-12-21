import type { GalleryImage } from "../components/Gallery";

// Sezioni della pagina, nell'ordine in cui compaiono (usate dalla navigazione laterale)
export const productSections = [
  {
    id: "roofs",
    labelKey: "products.nav.roofs",
  },
  {
    id: "floors",
    labelKey: "products.nav.floors",
  },
  {
    id: "stairs",
    labelKey: "products.nav.stairs",
  },
  {
    id: "objects",
    labelKey: "products.nav.objects",
  },
  {
    id: "design",
    labelKey: "products.nav.design",
  },
];

// ---------------------------------------------------------------------------
// Gallerie: le foto vengono lette in automatico dalle cartelle
//   src/assets/imgs/coperture
//   src/assets/imgs/pavimenti
//   src/assets/imgs/scale
//   src/assets/imgs/oggettistica
// in ordine di nome file (01-..., 02-..., ...). Per aggiungere o togliere una foto
// basta aggiungerla o cancellarla dalla cartella.
//
// Il titoletto viene dal nome del file senza numero: "07-grifone.jpg" usa la
// traduzione "gallery.objects.grifone". Se la traduzione manca, la foto non ha titoletto.
//
// Una foto può avere anche una descrizione, mostrata sotto la foto:
// "02-triplo-ligure.jpg" usa "gallery.roofsDescription.triplo-ligure".
// Il titoletto resta comunque sulla foto.
// ---------------------------------------------------------------------------
const toGalleryImages = (
  modules: Record<string, string>,
  captionPrefix: string
): GalleryImage[] =>
  Object.keys(modules)
    .sort()
    .map((path) => {
      const fileName = path.split("/").pop() ?? "";
      const slug = fileName.replace(/\.[^.]+$/, "").replace(/^\d+-/, "");
      return {
        src: modules[path],
        captionKey: `${captionPrefix}.${slug}`,
        descriptionKey: `${captionPrefix}Description.${slug}`,
      };
    });

export const roofImages = toGalleryImages(
  import.meta.glob<string>("../assets/imgs/coperture/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
  "gallery.roofs"
);

export const floorImages = toGalleryImages(
  import.meta.glob<string>("../assets/imgs/pavimenti/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
  "gallery.floors"
);

export const stairImages = toGalleryImages(
  import.meta.glob<string>("../assets/imgs/scale/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
  "gallery.stairs"
);

export const objectImages = toGalleryImages(
  import.meta.glob<string>("../assets/imgs/oggettistica/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
  "gallery.objects"
);
