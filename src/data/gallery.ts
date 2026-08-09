import { farmImages } from "@/data/images";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Drives the masonry layout — tall items span two rows on desktop. */
  aspect: "portrait" | "landscape" | "square";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "rows-at-dawn",
    src: farmImages.hero,
    alt: "Rows of dragon fruit posts stretching toward the horizon at sunrise",
    caption: "The rows at first light",
    aspect: "landscape",
  },
  {
    id: "plant",
    src: farmImages.plantPortrait,
    alt: "A mature dragon fruit plant draped over its supporting post",
    caption: "Twenty years on one post",
    aspect: "portrait",
  },
  {
    id: "flower",
    src: farmImages.flowerNight,
    alt: "A dragon fruit flower open at night",
    caption: "Open for one night only",
    aspect: "landscape",
  },
  {
    id: "fruit-macro",
    src: farmImages.fruitMacro,
    alt: "Close-up of ripe dragon fruit flesh flecked with seeds",
    caption: "Cut open, the same morning",
    aspect: "landscape",
  },
  {
    id: "harvest",
    src: farmImages.harvestCrate,
    alt: "A crate of freshly harvested dragon fruit at the edge of the field",
    caption: "Straight off the plant",
    aspect: "square",
  },
  {
    id: "visitors",
    src: farmImages.farmVisit,
    alt: "Visitors walking through the dragon fruit plantation",
    caption: "Visitors in the rows",
    aspect: "landscape",
  },
  {
    id: "packing",
    src: farmImages.packingSquare,
    alt: "Fruit being graded and packed into ventilated cartons",
    caption: "Graded and packed by hand",
    aspect: "square",
  },
  {
    id: "soil",
    src: farmImages.soilSquare,
    alt: "Rich composted soil around the base of a young plant",
    caption: "Where it actually starts",
    aspect: "square",
  },
  {
    id: "dusk",
    src: farmImages.farmRows,
    alt: "The plantation at dusk with warm light across the rows",
    caption: "Last of the light",
    aspect: "portrait",
  },
];
