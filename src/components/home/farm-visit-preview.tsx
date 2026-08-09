import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { visitHighlights } from "@/data/content";
import { farmImages } from "@/data/images";

export function FarmVisitPreview() {
  return (
    <section className="overflow-hidden section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Visit our farm"
            title="Come and stand in the rows"
            description="The best way to understand your food is to see where it grows. We open the farm to visitors through the season — families, school groups, photographers, chefs and anyone curious about how dragon fruit is actually grown."
          />

          <Reveal delay={120} className="prose-farm mt-7 max-w-xl">
            <p>
              A visit takes about an hour. You&apos;ll walk the plantation, see
              the plants on their posts, hear how the season works, and — if the
              timing is right — watch fruit being cut and packed. You can buy
              what was picked that morning before you leave.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {visitHighlights.map((highlight) => (
                <li
                  key={highlight.label}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <highlight.icon
                    className="size-4 shrink-0 text-leaf"
                    aria-hidden
                  />
                  {highlight.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={240} className="mt-9">
            <CtaLink href="/farm-visit" variant="primary" size="lg">
              Plan your farm visit
              <ArrowRight aria-hidden />
            </CtaLink>
          </Reveal>
        </div>

        <Reveal delay={100} className="relative">
          <FarmImage
            src={farmImages.farmVisit}
            alt="Visitors walking between the rows of dragon fruit plants during a farm tour"
            className="aspect-4/5 w-full sm:aspect-square lg:aspect-4/5"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <FarmImage
            src={farmImages.flowerSquare}
            alt="A dragon fruit flower open at night"
            className="absolute -bottom-8 -left-4 hidden aspect-square w-40 border-8 border-background sm:block lg:-left-10 lg:w-52"
            sizes="200px"
          />
        </Reveal>
      </div>
    </section>
  );
}
