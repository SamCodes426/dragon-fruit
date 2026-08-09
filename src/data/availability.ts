/**
 * Seasonal availability shown in the "What's growing now" section.
 *
 * PLACEHOLDER — update `status` and `updatedOn` as the season moves. When you
 * connect a backend, replace this module with a `GET /api/products` fetch;
 * the component only depends on the shape below.
 */

export type AvailabilityStatus = "harvesting" | "limited" | "out-of-season";

export type AvailabilityEntry = {
  productId: string;
  label: string;
  status: AvailabilityStatus;
  note: string;
};

export const availability: AvailabilityEntry[] = [
  {
    productId: "red-dragon-fruit",
    label: "Red-fleshed",
    status: "harvesting",
    note: "Picked to order, three mornings a week",
  },
  {
    productId: "white-dragon-fruit",
    label: "White-fleshed",
    status: "harvesting",
    note: "Steady supply through the main season",
  },
  {
    productId: "yellow-dragon-fruit",
    label: "Yellow",
    status: "out-of-season",
    note: "Ripens later — waitlist open",
  },
];

/** PLACEHOLDER — the date this list was last checked. */
export const availabilityUpdatedOn = "Updated at the start of this season";

/**
 * PLACEHOLDER — dragon fruit is a summer-to-autumn crop, but the exact window
 * depends on your region, variety and pruning cycle. Adjust to your farm.
 */
export const harvestSeason = {
  window: "June to November",
  peak: "August and September",
  detail:
    "Plants flower in cycles through the season, so fruit arrives in waves rather than all at once. We harvest against confirmed orders instead of holding stock.",
} as const;

export const statusLabels: Record<AvailabilityStatus, string> = {
  harvesting: "Harvesting now",
  limited: "Limited quantity",
  "out-of-season": "Out of season",
};
