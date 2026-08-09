import { farmImages } from "@/data/images";

/** Order sizes offered from the farm gate. Edit freely — the UI adapts. */
export const WEIGHT_OPTIONS = ["1 KG", "2 KG", "5 KG", "10 KG"] as const;
export type WeightOption = (typeof WEIGHT_OPTIONS)[number];

export type Product = {
  id: string;
  name: string;
  variety: string;
  tagline: string;
  description: string;
  tasteNotes: string;
  image: string;
  imageAlt: string;
  /** Flip to `false` when a variety is out of season. */
  available: boolean;
  /** Shown when `available` is false. */
  availabilityNote: string;
  weights: readonly WeightOption[];
  /**
   * PLACEHOLDER — leave as `null` to display "Price on request".
   * Set a number (₹ per kg) once your rates are fixed, e.g. `pricePerKg: 250`.
   */
  pricePerKg: number | null;
  accent: "flesh" | "cream" | "gold";
};

export const products: Product[] = [
  {
    id: "red-dragon-fruit",
    name: "Red-Fleshed Dragon Fruit",
    variety: "Red flesh · pink skin",
    tagline: "Our signature harvest",
    description:
      "Deep magenta flesh with a fuller, sweeter flavour than the white variety. The colour is entirely natural — it comes from betacyanin pigments in the fruit — and it holds beautifully in smoothies and bowls.",
    tasteNotes: "Sweet, mildly floral, juicy",
    image: farmImages.fruitRed,
    imageAlt:
      "A halved red-fleshed dragon fruit showing deep magenta flesh flecked with black seeds",
    available: true,
    availabilityNote: "Back in season from June",
    weights: WEIGHT_OPTIONS,
    pricePerKg: null,
    accent: "flesh",
  },
  {
    id: "white-dragon-fruit",
    name: "White-Fleshed Dragon Fruit",
    variety: "White flesh · pink skin",
    tagline: "The everyday favourite",
    description:
      "The most familiar variety: bright pink skin with crisp white flesh. Milder and more refreshing than the red, with a clean finish that works well for children and first-time tasters.",
    tasteNotes: "Light, crisp, gently sweet",
    image: farmImages.fruitWhite,
    imageAlt:
      "A halved white-fleshed dragon fruit showing crisp white flesh flecked with black seeds",
    available: true,
    availabilityNote: "Back in season from June",
    weights: WEIGHT_OPTIONS,
    pricePerKg: null,
    accent: "cream",
  },
  {
    id: "yellow-dragon-fruit",
    name: "Yellow Dragon Fruit",
    variety: "Yellow skin · white flesh",
    tagline: "Limited plots",
    description:
      "A smaller fruit with golden skin and translucent white flesh. It is the sweetest of the three and ripens later in the season, so we grow it in limited quantity for direct farm sales.",
    tasteNotes: "Intensely sweet, aromatic",
    image: farmImages.fruitYellow,
    imageAlt:
      "A halved yellow dragon fruit showing translucent white flesh flecked with black seeds",
    available: false,
    availabilityNote: "Expected late in the season — join the waitlist",
    weights: ["1 KG", "2 KG"],
    pricePerKg: null,
    accent: "gold",
  },
];

export const productById = (id: string) =>
  products.find((product) => product.id === id);

export const availableProducts = () =>
  products.filter((product) => product.available);
