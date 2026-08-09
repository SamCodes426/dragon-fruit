import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { sustainabilityPoints } from "@/data/content";
import { farmImages } from "@/data/images";

export function Sustainability() {
  return (
    <section className="overflow-hidden section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
          <Reveal className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our approach"
              title="Farming that has to still work in twenty years"
              description="A dragon fruit plant stays on its post for two decades. That timescale changes how you treat the ground it stands in — you are not farming a season, you are looking after a system."
            />

            <FarmImage
              src={farmImages.soilCare}
              alt="Composted soil and mulch around the base of a young dragon fruit plant"
              className="mt-10 aspect-4/3 w-full"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </Reveal>

          <ul className="grid gap-6 sm:grid-cols-2">
            {sustainabilityPoints.map((point, index) => (
              <Reveal
                as="li"
                key={point.title}
                delay={index * 80}
                className="rounded-organic border bg-surface p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                  <point.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl">{point.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <p className="container-prose mt-14 text-center text-xs leading-relaxed text-muted-foreground">
          These describe how we choose to farm. We hold no organic certification
          at this time, and we will say so plainly until we do — if and when the
          farm is certified, this note should be replaced with the certifying
          body and registration number.
        </p>
      </div>
    </section>
  );
}
