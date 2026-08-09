import { CalendarDays, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

import { CtaAnchor } from "@/components/common/cta-link";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ExperienceCards } from "@/components/farm-visit/experience-cards";
import { FarmVisitForm } from "@/components/farm-visit/farm-visit-form";
import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME, farmHours, whatsappUrl } from "@/data/farm";
import { farmImages } from "@/data/images";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Visit Our Farm",
  description: `Walk the dragon fruit plantation, see how the fruit is grown and harvested, and buy fresh from the packing shed. Request a farm visit at ${FARM_NAME}.`,
  alternates: { canonical: "/farm-visit" },
  openGraph: {
    title: `Visit Our Farm · ${FARM_NAME}`,
    description:
      "Walk the rows, watch the harvest, and take fruit home the day it was picked.",
    url: "/farm-visit",
  },
};

const goodToKnow = [
  {
    title: "Best time to come",
    body: "Early morning or late afternoon. The middle of the day is hot and hard on both visitors and plants, and the light is far better at the edges.",
  },
  {
    title: "What to wear",
    body: "Closed shoes and a hat. The rows are uneven and open to the sun, and the plants have spines — comfortable clothing you don't mind getting dusty.",
  },
  {
    title: "Bringing children",
    body: "Very welcome, and usually the most engaged visitors we get. Please keep an eye on little hands near the plants.",
  },
  {
    title: "Photography",
    body: "Encouraged. If you're shooting commercially or bringing lighting and crew, tell us in advance so we can plan around the work.",
  },
];

export default function FarmVisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit our farm"
        title="Come and see where your fruit grows"
        description="An hour in the rows explains more than any page can. Walk the plantation, learn how the season works, watch the harvest in progress, and take fruit home the morning it was cut."
        image={farmImages.farmVisitWide}
        imageAlt="Visitors walking through the dragon fruit plantation in the late afternoon"
      >
        <CtaAnchor
          href="#book-visit"
          variant="accent"
          size="lg"
          rel={undefined}
        >
          <CalendarDays aria-hidden />
          Plan your farm visit
        </CtaAnchor>
        <CtaAnchor
          href={whatsappUrl("visit")}
          target="_blank"
          variant="inverse"
          size="lg"
        >
          <MessageCircle aria-hidden />
          Ask on WhatsApp
        </CtaAnchor>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="The experience"
            title="What a visit looks like"
            description="Nothing staged and nothing rehearsed — a working farm, during a working day."
          />
          <div className="mt-14">
            <ExperienceCards />
          </div>
        </div>
      </section>

      <section className="grain bg-muted section-sm">
        <div className="relative z-2 container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Good to know"
            title="Before you set off"
            description="A few practical things that make the visit better for everyone."
          />

          <div>
            <ul className="grid gap-6 sm:grid-cols-2">
              {goodToKnow.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={index * 80}
                  className="rounded-organic border bg-surface p-7"
                >
                  <h3 className="text-lg">{item.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={200}>
              <dl className="mt-6 rounded-organic border bg-surface p-7">
                {farmHours.map((entry) => (
                  <div
                    key={entry.label}
                    className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b py-3 text-sm first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-muted-foreground">{entry.label}</dt>
                    <dd className="text-right">{entry.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="book-visit" className="scroll-mt-24 section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Book a visit"
              title="Request a farm visit"
              description="Tell us when you'd like to come and who's coming. We'll confirm the slot and send directions — visits are free, and there's no obligation to buy."
            />

            <Reveal
              delay={120}
              className="mt-12 rounded-organic border bg-surface p-7 sm:p-10"
            >
              <FarmVisitForm />
            </Reveal>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Farm Visit", path: "/farm-visit" },
        ])}
      />
    </>
  );
}
