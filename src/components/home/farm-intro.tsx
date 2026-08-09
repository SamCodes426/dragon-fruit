import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { farmImages } from "@/data/images";

export function FarmIntro() {
  return (
    <section className="overflow-hidden section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <FarmImage
            src={farmImages.farmStory}
            alt="Morning light across the dragon fruit rows with the farm team walking between the posts"
            className="aspect-4/5 w-full"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          {/* Small overlapping frame — asymmetry keeps the layout from feeling like a template. */}
          <FarmImage
            src={farmImages.fruitMacro}
            alt="Close-up of freshly cut dragon fruit"
            className="absolute -right-4 -bottom-8 hidden aspect-square w-44 border-8 border-background sm:block lg:-right-10 lg:w-56"
            sizes="220px"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Our farm"
            title="From our farm to your table"
            description="We are a family-run farm growing dragon fruit on our own land. Everything you order is grown, picked, graded and packed by the same people — there is no middle step where the fruit sits and waits."
          />

          <Reveal delay={120} className="prose-farm mt-8 max-w-xl">
            <p>
              Dragon fruit suits our land. It is a cactus: it wants heat, light
              and sharp drainage, and it rewards patient care rather than heavy
              inputs. Once a plant is established on its post it will crop for
              close to two decades, so we plan in seasons and not in weeks.
            </p>
            <p>
              Our approach is simple. Feed the soil with compost and mulch.
              Water precisely, through drip lines. Keep the canopy open so air
              and light do the work that chemicals would otherwise be asked to
              do. Then pick at the right moment — because with dragon fruit,
              timing is the whole difference between good and forgettable.
            </p>
            <p>
              Buying directly from us means the fruit reaches you at its best,
              and it means you can ask exactly how it was grown.{" "}
              <strong>We would rather you came and looked.</strong>
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-9">
            <CtaLink href="/our-farm" variant="outline" size="lg">
              Discover our farm
              <ArrowRight aria-hidden />
            </CtaLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
