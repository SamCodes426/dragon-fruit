/**
 * Central image map.
 *
 * The files in `public/images/` are generated placeholder artwork (see
 * `scripts/generate-placeholder-images.mjs`). To use real photography, drop
 * your files into `public/images/` and change the paths here — every component
 * reads from this object, so nothing else needs touching.
 *
 * Recommended real-photo sizes: hero 2400×1500, wide 2000×1250,
 * portrait 1200×1600, square 1200×1200. Export as WebP or JPEG (quality ~80).
 */
export const farmImages = {
  hero: "/images/hero-plantation.svg",
  farmRows: "/images/farm-rows.svg",
  farmStory: "/images/farm-story.svg",

  fruitRed: "/images/fruit-red.svg",
  fruitWhite: "/images/fruit-white.svg",
  fruitYellow: "/images/fruit-yellow.svg",
  fruitMacro: "/images/fruit-macro.svg",

  plantPortrait: "/images/plant-portrait.svg",
  plantDetail: "/images/plant-detail.svg",
  flowerNight: "/images/flower-night.svg",
  flowerSquare: "/images/flower-square.svg",

  harvestCrate: "/images/harvest-crate.svg",
  harvestWide: "/images/harvest-wide.svg",
  packing: "/images/packing.svg",
  packingSquare: "/images/packing-square.svg",

  farmVisit: "/images/farm-visit.svg",
  farmVisitWide: "/images/farm-visit-wide.svg",

  soilCare: "/images/soil-care.svg",
  soilSquare: "/images/soil-square.svg",

  textureGreen: "/images/texture-green.svg",
  texturePink: "/images/texture-pink.svg",
} as const;

export type FarmImageKey = keyof typeof farmImages;
