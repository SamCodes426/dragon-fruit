import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";

import { CtaAnchor } from "@/components/common/cta-link";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Faq } from "@/components/home/faq";
import { SeasonalAvailability } from "@/components/home/seasonal-availability";
import { PageHero } from "@/components/layout/page-hero";
import { BulkEnquiryForm } from "@/components/order/bulk-enquiry-form";
import { OrderForm } from "@/components/order/order-form";
import { ProductCard } from "@/components/order/product-card";
import { bulkBuyers } from "@/data/content";
import { FARM_NAME, whatsappUrl } from "@/data/farm";
import { farmImages } from "@/data/images";
import { products } from "@/data/products";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Order Fresh Dragon Fruit",
  description: `Order red, white and yellow dragon fruit direct from ${FARM_NAME}. Harvested to order in 1, 2, 5 and 10 kg boxes, with bulk and wholesale supply available.`,
  alternates: { canonical: "/order" },
  openGraph: {
    title: `Order Fresh Dragon Fruit · ${FARM_NAME}`,
    description:
      "Harvested to order and packed the same day. Choose a variety and tell us how much.",
    url: "/order",
  },
};

const orderSteps = [
  {
    title: "Send your request",
    body: "Choose a variety and an order size, and tell us when you'd like it. Nothing is charged at this stage.",
  },
  {
    title: "We confirm",
    body: "We check what's ripening, confirm the harvest date and the price, and agree delivery or pickup with you.",
  },
  {
    title: "We pick and pack",
    body: "Your fruit is cut on the morning it's despatched, graded by hand, and packed into ventilated boxes.",
  },
  {
    title: "It reaches you",
    body: "Delivered or collected from the farm — usually within a day or two of leaving the plant.",
  },
];

export default async function OrderPage({ searchParams }: PageProps<"/order">) {
  // Product cards deep-link here with ?product=<id> so the form opens on the
  // variety the visitor was looking at.
  const params = await searchParams;
  const requested = params?.product;
  const defaultProductId =
    typeof requested === "string" &&
    products.some((product) => product.id === requested)
      ? requested
      : undefined;

  return (
    <>
      <PageHero
        eyebrow="Order"
        title="Fresh dragon fruit, straight from the farm"
        description="We harvest against confirmed orders instead of holding stock. Tell us what you need and we'll come back with availability, the harvest date and the price before anything is cut."
        image={farmImages.harvestCrate}
        imageAlt="A crate of freshly harvested dragon fruit at the edge of the field"
      >
        <CtaAnchor
          href="#order-form"
          variant="accent"
          size="lg"
          rel={undefined}
        >
          Place an order request
        </CtaAnchor>
        <CtaAnchor
          href={whatsappUrl("order")}
          target="_blank"
          variant="inverse"
          size="lg"
        >
          <MessageCircle aria-hidden />
          Order on WhatsApp
        </CtaAnchor>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we grow"
            title="Choose your variety"
            description="All three grow on the same land and are picked the same way. The difference is in the flesh — how sweet, how soft, and how vivid."
          />

          <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal
                as="li"
                key={product.id}
                delay={index * 100}
                className="h-full"
              >
                <ProductCard product={product} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <SeasonalAvailability />

      <section className="section-sm">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Four steps, no payment online"
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 90}
                className="rounded-organic border bg-surface p-7"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-accent/8 font-mono text-sm font-semibold text-accent">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg">{step.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="order-form" className="scroll-mt-24 section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Order request"
              title="Tell us what you need"
              description="Everything marked with an asterisk is required. We'll be in touch to confirm before your fruit is picked."
            />
            <Reveal
              delay={120}
              className="mt-12 rounded-organic border bg-surface p-7 sm:p-10"
            >
              <OrderForm defaultProductId={defaultProductId} />
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="bulk-enquiry"
        className="grain scroll-mt-24 bg-forest-deep section"
      >
        <div className="relative z-2 container-page">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                tone="inverse"
                eyebrow="Bulk & wholesale"
                title="Looking for dragon fruit in bulk?"
                description="We supply businesses that care where their fruit comes from. Give us your volume and schedule and we'll plan the harvest around it."
              />
              <Reveal delay={140}>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {bulkBuyers.map((buyer) => (
                    <li
                      key={buyer}
                      className="rounded-full border border-cream/15 px-3.5 py-1.5 text-xs font-medium text-cream/75"
                    >
                      {buyer}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-sm leading-relaxed text-cream/60">
                  Regular supply during peak weeks needs planning — the earlier
                  we know your requirement, the better we can hold fruit for
                  you.
                </p>
              </Reveal>
            </div>

            <Reveal
              delay={100}
              className="rounded-organic bg-cream p-7 sm:p-10"
            >
              <BulkEnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      <Faq />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Order", path: "/order" },
        ])}
      />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
