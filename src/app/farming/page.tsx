import type { Metadata } from "next";

import { CtaLink } from "@/components/common/cta-link";
import { JsonLd } from "@/components/common/json-ld";
import { SectionHeading } from "@/components/common/section-heading";
import { FarmingTimeline } from "@/components/farming/farming-timeline";
import { Sustainability } from "@/components/farming/sustainability";
import { HarvestSection } from "@/components/home/harvest-section";
import { OrderCta } from "@/components/home/order-cta";
import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME } from "@/data/farm";
import { farmImages } from "@/data/images";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Farming Practices",
  description: `How ${FARM_NAME} grows dragon fruit: soil preparation, planting, natural nutrition, drip irrigation, pruning, pollination, harvesting, and packing.`,
  alternates: { canonical: "/farming" },
  openGraph: {
    title: `Grown With Care · ${FARM_NAME}`,
    description:
      "The nine stages of our season, from preparing the beds to sealing the last box.",
    url: "/farming",
  },
};

export default function FarmingPage() {
  return (
    <>
      <PageHero
        eyebrow="Grown with care"
        title="How our dragon fruit is actually grown"
        description="No mystique and no marketing language — just the sequence of work that turns a cutting on a post into fruit in a box, and the reasoning behind each step."
        image={farmImages.plantDetail}
        imageAlt="A dragon fruit plant trained over its supporting post, arms heavy with fruit"
      >
        <CtaLink href="/farm-visit" variant="accent" size="lg">
          See it for yourself
        </CtaLink>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="The season"
            title="Nine stages, start to finish"
            description="Dragon fruit rewards patience. Each of these stages sets up the next, and shortcuts taken early show up in the fruit months later."
          />
          <FarmingTimeline />
        </div>
      </section>

      <Sustainability />
      <HarvestSection />
      <OrderCta />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Farming Practices", path: "/farming" },
        ])}
      />
    </>
  );
}
