import type { Metadata } from "next";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { Sustainability } from "@/components/farming/sustainability";
import { ContactCta } from "@/components/home/contact-cta";
import { HarvestSection } from "@/components/home/harvest-section";
import { TrustBar } from "@/components/home/trust-bar";
import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME } from "@/data/farm";
import { farmImages } from "@/data/images";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Our Farm",
  description: `Meet ${FARM_NAME} — a family-run dragon fruit farm. How we came to grow pitaya, how we look after the land, and why we sell directly rather than through a mandi.`,
  alternates: { canonical: "/our-farm" },
  openGraph: {
    title: `Our Farm · ${FARM_NAME}`,
    description:
      "A family-run dragon fruit farm: our story, our land, and how we choose to grow.",
    url: "/our-farm",
  },
};

const principles = [
  {
    title: "Grow for flavour, not for haulage",
    body: "Fruit bred to survive long supply chains is bred for toughness. Selling directly means we can pick at proper ripeness instead of picking early and hoping.",
  },
  {
    title: "Feed the soil first",
    body: "Compost, mulch and crop residue go back into the beds every season. The plant is only ever as good as what it is standing in.",
  },
  {
    title: "Intervene as little as we can",
    body: "Spacing, pruning and airflow prevent most problems before they start. Treating on a fixed schedule is easier; doing it only when needed is better.",
  },
  {
    title: "Keep the gate open",
    body: "Anyone buying from us can come and look at the rows. Transparency is not a marketing line — it is the reason we can say what we say.",
  },
];

export default function OurFarmPage() {
  return (
    <>
      <PageHero
        eyebrow="Our farm"
        title="A family farm, a strange and beautiful crop"
        description="We grow dragon fruit on our own land, harvest it ourselves, and sell it directly to the people who eat it. This page is the long version of how that works."
        image={farmImages.farmRows}
        imageAlt="The dragon fruit plantation at dusk, rows of posts catching the last light"
      >
        <CtaLink href="/farm-visit" variant="accent" size="lg">
          Come and see it
        </CtaLink>
        <CtaLink href="/order" variant="inverse" size="lg">
          Order fresh fruit
        </CtaLink>
      </PageHero>

      <TrustBar />

      <section className="overflow-hidden section">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <FarmImage
              src={farmImages.farmStory}
              alt="The farm team walking the rows in early morning light"
              className="aspect-4/5 w-full"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <FarmImage
              src={farmImages.plantDetail}
              alt="A dragon fruit plant trained over its concrete support post"
              className="absolute -right-4 -bottom-10 hidden aspect-4/3 w-52 border-8 border-background sm:block lg:-right-12 lg:w-64"
              sizes="260px"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Why we planted a cactus"
              description="PLACEHOLDER — replace the story below with your own. Keep the shape: how the farm started, why dragon fruit, and what you have learned. Specific detail is what makes this section worth reading."
            />

            <Reveal delay={120} className="prose-farm mt-8">
              <p>
                Our land is hot, bright and free-draining — conditions that
                punish a lot of crops and suit a cactus perfectly. Dragon fruit
                asked less of our water than the alternatives and gave us
                something we could sell on its own merits rather than by the
                tonne.
              </p>
              <p>
                The first posts went in knowing they would still be standing two
                decades later. That single fact changed everything about how we
                farm. You cannot exhaust the soil in year three if you intend to
                be picking from the same plant in year eighteen.
              </p>
              <p>
                We learned the rest slowly, and mostly the hard way: that
                airflow matters more than spray, that overloaded arms give small
                fruit, and that{" "}
                <strong>
                  nearly everything about how a dragon fruit tastes is decided
                  in the week before it is cut.
                </strong>
              </p>
              <p>
                Today we grow red, white and yellow-fleshed varieties, harvest
                against confirmed orders, and pack everything by hand on the
                farm.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain bg-muted section">
        <div className="relative z-2 container-page">
          <SectionHeading
            align="center"
            eyebrow="How we think about it"
            title="Four things we decided early"
          />

          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal
                as="li"
                key={principle.title}
                delay={index * 90}
                className="rounded-organic border bg-surface p-8"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl sm:text-2xl">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {principle.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Sustainability />
      <HarvestSection />
      <ContactCta />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Farm", path: "/our-farm" },
        ])}
      />
    </>
  );
}
