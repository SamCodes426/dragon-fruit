/**
 * Farm identity, contact details and navigation.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * EVERYTHING MARKED `PLACEHOLDER` MUST BE REPLACED BEFORE GOING LIVE.
 * These values are used across the whole site; this is the only file to edit.
 * ─────────────────────────────────────────────────────────────────────────
 */

/** The farm's trading name. Used for the logo, titles, metadata and structured data. */
export const FARM_NAME = "ShivLax";

/** PLACEHOLDER — one line under the logo and in the footer. */
export const FARM_TAGLINE = "Organically grown dragon fruit";

export const FARM_DESCRIPTION =
  "A family-run dragon fruit farm growing red, white and yellow-fleshed fruit with organic practices, harvested to order and sold directly from our fields.";

/**
 * Contact details. Keep the raw digits in `phoneRaw` / `whatsappRaw` (country
 * code, no spaces or symbols) — `tel:` and `wa.me` links are built from them.
 */
export const farmContact = {
  /** PLACEHOLDER */
  phone: "+91 00000 00000",
  /** PLACEHOLDER — digits only, including country code. */
  phoneRaw: "910000000000",
  /** PLACEHOLDER — digits only, including country code. */
  whatsappRaw: "910000000000",
  /** PLACEHOLDER */
  email: "hello@yourfarmname.com",
  /** PLACEHOLDER */
  addressLines: [
    "Survey No. 00, Village Name",
    "Taluka, District",
    "State 000000, India",
  ],
  /** PLACEHOLDER — paste the "share" link from Google Maps. */
  mapsUrl: "https://maps.google.com/?q=your+farm+location",
  /** PLACEHOLDER — a Google Maps "embed" iframe src. Leave empty to show the styled fallback. */
  mapsEmbedUrl: "",
} as const;

/**
 * Set to `true` only once the details above are real. Guards the LocalBusiness
 * structured data so search engines are never fed placeholder contact info.
 */
export const HAS_VERIFIED_CONTACT_DETAILS = false;

export const farmHours = [
  { label: "Farm store", value: "Mon – Sat, 8:00 am – 6:00 pm" },
  {
    label: "Farm visits",
    value: "Daily, 7:00 am – 10:00 am & 4:00 pm – 6:00 pm",
  },
  { label: "Phone & WhatsApp", value: "Daily, 8:00 am – 8:00 pm" },
] as const;

/** PLACEHOLDER — swap in your real profiles, or delete the ones you don't use. */
export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
  { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
] as const;

export const mainNav = [
  { title: "Home", href: "/" },
  { title: "Our Farm", href: "/our-farm" },
  { title: "Dragon Fruit", href: "/dragon-fruit" },
  { title: "Farming", href: "/farming" },
  { title: "Farm Visit", href: "/farm-visit" },
  { title: "Order", href: "/order" },
  { title: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  explore: [
    { title: "Home", href: "/" },
    { title: "Our Farm", href: "/our-farm" },
    { title: "Dragon Fruit", href: "/dragon-fruit" },
    { title: "Farming Practices", href: "/farming" },
    { title: "Farm Visit", href: "/farm-visit" },
  ],
  customers: [
    { title: "Order Dragon Fruit", href: "/order" },
    { title: "Book a Farm Visit", href: "/farm-visit" },
    { title: "Bulk & Wholesale", href: "/order" },
    { title: "Contact Us", href: "/contact" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms & Conditions", href: "/terms" },
  ],
} as const;

/** Pre-filled WhatsApp messages, kept together so the wording stays consistent. */
export const whatsappMessages = {
  order: `Hello ${FARM_NAME}, I would like to order fresh dragon fruit from your farm.`,
  visit: `Hello ${FARM_NAME}, I would like to plan a visit to your farm.`,
  bulk: `Hello ${FARM_NAME}, I would like to enquire about bulk dragon fruit orders.`,
  general: `Hello ${FARM_NAME}, I have a question about your dragon fruit.`,
} as const;

export type WhatsAppTopic = keyof typeof whatsappMessages;

/** Builds a wa.me deep link with the message pre-filled. */
export function whatsappUrl(topic: WhatsAppTopic = "general"): string {
  return `https://wa.me/${farmContact.whatsappRaw}?text=${encodeURIComponent(
    whatsappMessages[topic],
  )}`;
}

export const telUrl = `tel:+${farmContact.phoneRaw}`;
export const mailtoUrl = `mailto:${farmContact.email}`;
export const farmAddress = farmContact.addressLines.join(", ");
