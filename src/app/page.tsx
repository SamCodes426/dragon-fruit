import type { Metadata } from "next";

import { JsonLd } from "@/components/common/json-ld";
import { BulkOrders } from "@/components/home/bulk-orders";
import { ContactCta } from "@/components/home/contact-cta";
import { DragonFruitIntro } from "@/components/home/dragon-fruit-intro";
import { Faq } from "@/components/home/faq";
import { FarmIntro } from "@/components/home/farm-intro";
import { FarmVisitPreview } from "@/components/home/farm-visit-preview";
import { FarmingPractices } from "@/components/home/farming-practices";
import { GallerySection } from "@/components/home/gallery-section";
import { HarvestSection } from "@/components/home/harvest-section";
import { Hero } from "@/components/home/hero";
import { OrderCta } from "@/components/home/order-cta";
import { ProductPreview } from "@/components/home/product-preview";
import { SeasonalAvailability } from "@/components/home/seasonal-availability";
import { Testimonials } from "@/components/home/testimonials";
import { TrustBar } from "@/components/home/trust-bar";
import { WhyDragonFruit } from "@/components/home/why-dragon-fruit";
import { siteConfig } from "@/config/site";
import { FARM_NAME } from "@/data/farm";
import { faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: `Fresh Organic Dragon Fruit, Grown on Our Farm | ${FARM_NAME}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FarmIntro />
      <DragonFruitIntro />
      <WhyDragonFruit />
      <FarmingPractices />
      <HarvestSection />
      <ProductPreview />
      <SeasonalAvailability />
      <OrderCta />
      <FarmVisitPreview />
      <GallerySection />
      <Testimonials />
      <Faq />
      <BulkOrders />
      <ContactCta />

      <JsonLd data={faqJsonLd()} />
    </>
  );
}
