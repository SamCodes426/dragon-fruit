import { siteConfig } from "@/config/site";
import {
  FARM_DESCRIPTION,
  FARM_NAME,
  HAS_VERIFIED_CONTACT_DETAILS,
  farmContact,
} from "@/data/farm";
import { faqs } from "@/data/faqs";
import { farmImages } from "@/data/images";

/**
 * Structured data builders.
 *
 * Rule of thumb applied here: only publish what is actually true. The
 * LocalBusiness block stays out of the page until `HAS_VERIFIED_CONTACT_DETAILS`
 * is flipped in `src/data/farm.ts`, so search engines are never handed the
 * placeholder phone number and address.
 */

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: FARM_NAME,
    description: FARM_DESCRIPTION,
    url: siteConfig.url,
    logo: absolute(farmImages.fruitRed),
  };
}

/** Returns `null` until the contact details in `src/data/farm.ts` are real. */
export function localBusinessJsonLd(): Record<string, unknown> | null {
  if (!HAS_VERIFIED_CONTACT_DETAILS) return null;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}#farm`,
    name: FARM_NAME,
    description: FARM_DESCRIPTION,
    url: siteConfig.url,
    image: absolute(farmImages.hero),
    telephone: farmContact.phone,
    email: farmContact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: farmContact.addressLines[0],
      addressLocality: farmContact.addressLines[1],
      addressRegion: farmContact.addressLines[2],
      addressCountry: "IN",
    },
    hasMap: farmContact.mapsUrl,
  };
}

export function faqJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(
  trail: readonly { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}
