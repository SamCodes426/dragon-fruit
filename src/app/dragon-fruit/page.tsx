import { Refrigerator, Scissors, Soup, Timer } from "lucide-react";
import type { Metadata } from "next";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { DragonFruitIntro } from "@/components/home/dragon-fruit-intro";
import { OrderCta } from "@/components/home/order-cta";
import { SeasonalAvailability } from "@/components/home/seasonal-availability";
import { WhyDragonFruit } from "@/components/home/why-dragon-fruit";
import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME } from "@/data/farm";
import { farmImages } from "@/data/images";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Dragon Fruit — Varieties, Taste & How to Eat It",
  description:
    "What dragon fruit is, where it comes from, how the red, white and yellow varieties differ, and how to choose, cut and store it.",
  alternates: { canonical: "/dragon-fruit" },
  openGraph: {
    title: `Dragon Fruit: A Grower's Guide · ${FARM_NAME}`,
    description:
      "Varieties, taste, texture, and how to pick, cut and store dragon fruit — from the people who grow it.",
    url: "/dragon-fruit",
  },
};

const howToEat = [
  {
    icon: Scissors,
    title: "Cutting it",
    body: "Halve it lengthways and scoop the flesh out with a spoon, or peel the skin back with your fingers — it comes away easily when ripe. Cube the flesh for fruit bowls and salads.",
  },
  {
    icon: Timer,
    title: "Knowing it's ripe",
    body: "The skin should be evenly coloured and give very slightly under a thumb, and the leafy bracts start to dry at the tips. Rock-hard fruit was cut too early; badly soft fruit is past it.",
  },
  {
    icon: Refrigerator,
    title: "Storing it",
    body: "Room temperature if you'll eat it within a day or two, refrigerated to hold it longer. Once cut, cover and refrigerate — the flesh dries out quickly in open air.",
  },
  {
    icon: Soup,
    title: "Using it",
    body: "Fresh with a spoon is the honest answer. Beyond that: smoothies, lassi, yoghurt bowls, fruit salads, sorbet and popsicles. The red variety colours anything it touches.",
  },
];

const nutritionNotes = [
  "Mostly water, which is why it is so refreshing",
  "A source of dietary fibre",
  "Contains vitamin C and other plant compounds",
  "Naturally fat-free with edible seeds",
];

export default function DragonFruitPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet the fruit"
        title="Dragon fruit, explained by the people growing it"
        description="Pitaya is the fruit of a climbing cactus: dramatic to look at, mild to eat, and much simpler to prepare than it appears. Here is everything worth knowing before you order."
        image={farmImages.fruitMacro}
        imageAlt="Close-up of dragon fruit flesh flecked with fine black seeds"
      >
        <CtaLink href="/order" variant="accent" size="lg">
          Order fresh dragon fruit
        </CtaLink>
      </PageHero>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="What it is"
              title="A cactus fruit that flowers for one night"
              description="Dragon fruit grows on Hylocereus, a climbing cactus native to Central America and now grown widely across South and South-East Asia."
            />
            <Reveal delay={120} className="prose-farm mt-8">
              <p>
                The plant produces long, trailing arms that are trained over
                posts. Through the season it throws out enormous white flowers
                which open after dark and close by sunrise — a single night,
                once a year per bud. Pollinated flowers set fruit within days,
                and the fruit fills out over roughly a month.
              </p>
              <p>
                What arrives in your hand is a fist-sized fruit with bright skin
                and soft, seeded flesh. The seeds are edible and stay slightly
                crunchy, which is most of what makes the texture interesting.
              </p>
              <p>
                Crucially,{" "}
                <strong>dragon fruit does not ripen after it is cut.</strong>{" "}
                Whatever sweetness it has when it leaves the plant is all it
                will ever have — which is why picking time, not shelf time,
                decides quality.
              </p>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <FarmImage
              src={farmImages.flowerNight}
              alt="A large white dragon fruit flower open at night"
              className="aspect-4/3 w-full"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="mt-6 rounded-organic bg-muted p-7">
              <h3 className="text-lg">Nutritionally, in general terms</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {nutritionNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-[0.9375rem] text-muted-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {note}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                These are general properties of the fruit, not measured values
                for our harvest, and nothing here is medical advice. If you want
                exact figures on your packaging, have a sample lab-tested and
                replace this panel with the results.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <DragonFruitIntro />
      <WhyDragonFruit />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="In the kitchen"
            title="Choosing, cutting and keeping it"
          />

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howToEat.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 90}
                className="rounded-organic border bg-surface p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-accent/8 text-accent">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <SeasonalAvailability />
      <OrderCta />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Dragon Fruit", path: "/dragon-fruit" },
        ])}
      />
    </>
  );
}
