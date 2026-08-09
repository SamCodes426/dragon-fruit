import {
  Award,
  Camera,
  Clock,
  Droplets,
  Flower2,
  GraduationCap,
  Handshake,
  Heart,
  Leaf,
  Recycle,
  Salad,
  Scissors,
  ShoppingBasket,
  Sparkles,
  Sprout,
  Sun,
  Truck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { farmImages } from "@/data/images";

/* -------------------------------------------------------------------------- */
/* Trust bar                                                                  */
/* -------------------------------------------------------------------------- */

export type TrustItem = { icon: LucideIcon; title: string; detail: string };

export const trustItems: TrustItem[] = [
  {
    icon: Sprout,
    title: "Organic farming practices",
    detail:
      "Compost, mulch and biological pest control instead of routine chemicals",
  },
  {
    icon: Scissors,
    title: "Harvested to order",
    detail: "Cut the morning your order is packed, not held in cold storage",
  },
  {
    icon: Truck,
    title: "Direct from the farm",
    detail: "No mandi, no middlemen — the fruit travels from our rows to you",
  },
  {
    icon: Users,
    title: "Open to visitors",
    detail: "Come and see exactly how and where your fruit is grown",
  },
];

/* -------------------------------------------------------------------------- */
/* Dragon fruit varieties (educational cards)                                 */
/* -------------------------------------------------------------------------- */

export type Variety = {
  id: string;
  name: string;
  skin: string;
  flesh: string;
  taste: string;
  texture: string;
  bestFor: string;
  image: string;
  imageAlt: string;
};

export const varieties: Variety[] = [
  {
    id: "red",
    name: "Red-fleshed",
    skin: "Bright pink, leafy green bracts",
    flesh: "Deep magenta, black seeds throughout",
    taste: "The sweetest of the pink-skinned fruit, with a faint floral note",
    texture: "Soft and juicy, close to a ripe kiwi",
    bestFor: "Eating fresh, smoothie bowls, natural colour in desserts",
    image: farmImages.fruitRed,
    imageAlt: "Red-fleshed dragon fruit cut in half",
  },
  {
    id: "white",
    name: "White-fleshed",
    skin: "Bright pink, leafy green bracts",
    flesh: "Crisp white, black seeds throughout",
    taste: "Mild and refreshing rather than sugary",
    texture: "Crisp and watery, closer to a pear",
    bestFor: "Fruit plates, salads, chilled slices on a hot afternoon",
    image: farmImages.fruitWhite,
    imageAlt: "White-fleshed dragon fruit cut in half",
  },
  {
    id: "yellow",
    name: "Yellow",
    skin: "Golden yellow, small and knobbly",
    flesh: "Translucent white, larger seeds",
    taste: "Noticeably sweeter and more aromatic than either pink variety",
    texture: "Tender, almost melting",
    bestFor: "Eating on its own — it rarely makes it as far as the kitchen",
    image: farmImages.fruitYellow,
    imageAlt: "Yellow dragon fruit cut in half",
  },
];

/* -------------------------------------------------------------------------- */
/* Why dragon fruit                                                           */
/* -------------------------------------------------------------------------- */

export type Benefit = { icon: LucideIcon; title: string; description: string };

export const benefits: Benefit[] = [
  {
    icon: Droplets,
    title: "Naturally refreshing",
    description:
      "Dragon fruit is mostly water, which is why a chilled half eaten with a spoon is so welcome in the heat. It is light enough for an everyday snack.",
  },
  {
    icon: Heart,
    title: "A nutrient-rich fruit",
    description:
      "Like most fresh fruit, it contributes dietary fibre, vitamin C and plant compounds to a balanced diet. We make no medical claims — it is simply good fruit.",
  },
  {
    icon: Salad,
    title: "Genuinely versatile",
    description:
      "Eat it fresh with a spoon, cube it into fruit bowls and salads, blend it into smoothies and lassi, or freeze it into sorbet and popsicles.",
  },
  {
    icon: Sparkles,
    title: "Beautiful on the plate",
    description:
      "Few fruits look like this. The speckled flesh and vivid skin make it a favourite for breakfast spreads, celebrations and gifting.",
  },
];

/* -------------------------------------------------------------------------- */
/* Farming practices timeline                                                 */
/* -------------------------------------------------------------------------- */

export type FarmingStage = {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const farmingStages: FarmingStage[] = [
  {
    id: "soil",
    step: "01",
    title: "Soil preparation",
    description:
      "We test the soil before planting and build it up with farmyard manure and compost. Dragon fruit is a cactus, so drainage matters more than richness — beds are raised and kept loose.",
    icon: Sprout,
  },
  {
    id: "planting",
    step: "02",
    title: "Planting",
    description:
      "Cuttings are set at the base of concrete posts, four to a post. The posts carry the plant for two decades, so spacing and alignment are decided once and carefully.",
    icon: Leaf,
  },
  {
    id: "nutrition",
    step: "03",
    title: "Natural nutrition",
    description:
      "Compost, vermicompost and organic mulch go back into the beds through the season. We feed the soil and let the soil feed the plant.",
    icon: Recycle,
  },
  {
    id: "irrigation",
    step: "04",
    title: "Irrigation",
    description:
      "Drip lines deliver measured water to each post. Dragon fruit resents wet feet, so we water little and often rather than flooding the rows.",
    icon: Droplets,
  },
  {
    id: "plant-care",
    step: "05",
    title: "Plant care",
    description:
      "Pruning keeps the canopy open to light and air, which is the single most effective way to prevent disease. Weak and crowded arms are removed by hand.",
    icon: Scissors,
  },
  {
    id: "flowering",
    step: "06",
    title: "Flowering",
    description:
      "The flowers open for a single night and close by morning. During flowering cycles we work the rows after dark to support pollination.",
    icon: Flower2,
  },
  {
    id: "fruit",
    step: "07",
    title: "Fruit development",
    description:
      "Fruit sets within days of pollination and fills out over roughly a month. Overloaded arms are thinned so the remaining fruit reaches full size.",
    icon: Sun,
  },
  {
    id: "harvest",
    step: "08",
    title: "Harvesting",
    description:
      "Dragon fruit does not ripen further once cut, so timing is everything. We pick by colour and by the lift of the bracts, in the cool of the morning.",
    icon: ShoppingBasket,
  },
  {
    id: "packing",
    step: "09",
    title: "Sorting & packing",
    description:
      "Fruit is graded by size and condition, wiped down, and packed in ventilated boxes the same day. Anything that will not travel well stays on the farm.",
    icon: Award,
  },
];

/* -------------------------------------------------------------------------- */
/* Sustainability                                                             */
/* -------------------------------------------------------------------------- */

export type SustainabilityPoint = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const sustainabilityPoints: SustainabilityPoint[] = [
  {
    title: "Water used deliberately",
    description:
      "Drip irrigation and mulched beds mean the water we draw reaches the root zone instead of evaporating off bare ground.",
    icon: Droplets,
  },
  {
    title: "Soil that improves each year",
    description:
      "Compost, crop residue and cover growth go back into the beds. Healthy soil structure is what carries a twenty-year crop.",
    icon: Sprout,
  },
  {
    title: "Reduced chemical dependency",
    description:
      "We rely on pruning, spacing and airflow to manage disease pressure, and treat intervention as a last resort rather than a schedule.",
    icon: Leaf,
  },
  {
    title: "Room for other life",
    description:
      "Flowering borders and undisturbed edges keep pollinators and birds on the farm. A plot with only one living thing in it is a fragile plot.",
    icon: Flower2,
  },
  {
    title: "Composting on site",
    description:
      "Prunings and farm waste are composted here rather than burned, and return to the rows as the following season's nutrition.",
    icon: Recycle,
  },
  {
    title: "Considered packaging",
    description:
      "Ventilated cartons and paper cushioning, sized to the order. We would rather pack a smaller box well than a large one loosely.",
    icon: ShoppingBasket,
  },
];

/* -------------------------------------------------------------------------- */
/* Farm visit experiences                                                     */
/* -------------------------------------------------------------------------- */

export type Experience = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
};

export const experiences: Experience[] = [
  {
    title: "Walk through the plantation",
    description:
      "Rows of cactus arms on concrete posts, taller than most people expect. It is a strange and beautiful crop to stand inside.",
    icon: Leaf,
    image: farmImages.farmVisit,
    imageAlt: "Visitors walking between rows of dragon fruit plants",
  },
  {
    title: "Learn how it is grown",
    description:
      "From cutting to post to harvest — the full cycle, explained by the people who do it, with the plants in front of you.",
    icon: GraduationCap,
    image: farmImages.plantDetail,
    imageAlt: "Close view of a dragon fruit plant on its supporting post",
  },
  {
    title: "See the harvest",
    description:
      "During the season you can watch fruit being cut, graded and packed, and understand why picking time decides the taste.",
    icon: ShoppingBasket,
    image: farmImages.harvestCrate,
    imageAlt: "A wooden crate filled with freshly harvested dragon fruit",
  },
  {
    title: "Take fruit home",
    description:
      "Buy what was picked that morning, straight from the packing shed, at farm-gate prices.",
    icon: Handshake,
    image: farmImages.packing,
    imageAlt: "Dragon fruit being sorted and packed into ventilated cartons",
  },
];

export const visitPurposes = [
  "Family visit",
  "School or educational visit",
  "Photography",
  "Business visit",
  "Agriculture learning",
  "Other",
] as const;

export type VisitPurpose = (typeof visitPurposes)[number];

export const visitHighlights = [
  { icon: Clock, label: "About 60–90 minutes" },
  { icon: Users, label: "Families and groups welcome" },
  { icon: Camera, label: "Photography allowed" },
  { icon: Sun, label: "Mornings and late afternoons" },
] as const;

/* -------------------------------------------------------------------------- */
/* Bulk / wholesale                                                           */
/* -------------------------------------------------------------------------- */

export const bulkBuyers = [
  "Restaurants",
  "Hotels & resorts",
  "Cafés",
  "Juice bars",
  "Retailers",
  "Distributors",
  "Fruit shops",
  "Corporate gifting",
] as const;
