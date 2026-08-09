export type Testimonial = {
  id: string;
  name: string;
  location: string;
  role: string;
  review: string;
};

/**
 * ─────────────────────────────────────────────────────────────────────────
 * SAMPLE CONTENT — these are not real customers.
 *
 * The names, locations and words below are placeholders describing the kind
 * of feedback that belongs here. Replace every entry with real, permitted
 * quotes from actual customers before launch, or delete the section entirely.
 * Publishing invented testimonials as if they were genuine is both misleading
 * and, in most markets, unlawful.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    name: "Customer name",
    location: "City",
    role: "Home customer",
    review:
      "Sample review — replace with a real quote about freshness and how quickly the fruit arrived after harvest.",
  },
  {
    id: "sample-2",
    name: "Customer name",
    location: "City",
    role: "Café owner",
    review:
      "Sample review — replace with a real quote from a business customer about consistency, grading and supply during peak weeks.",
  },
  {
    id: "sample-3",
    name: "Customer name",
    location: "City",
    role: "Farm visitor",
    review:
      "Sample review — replace with a real quote from someone who visited the farm, about the walk through the rows and what they learned.",
  },
];

/** Set to `true` once `testimonials` holds genuine, permitted quotes. */
export const TESTIMONIALS_ARE_REAL = false;
