import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { FarmingTimeline } from "@/components/farming/farming-timeline";

export function FarmingPractices() {
  return (
    <section id="farming" className="grain bg-forest-deep section text-cream">
      <div className="relative z-2 container-page">
        <SectionHeading
          tone="inverse"
          align="center"
          eyebrow="Grown with care"
          title="Nine stages, one season"
          description="Dragon fruit is not a crop you can rush. This is the cycle we work through every year, from preparing the beds to sealing the last box."
        />

        <FarmingTimeline tone="inverse" />

        <Reveal className="mt-14 flex justify-center">
          <CtaLink href="/farming" variant="inverse" size="lg">
            More on how we farm
            <ArrowRight aria-hidden />
          </CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
