import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { benefits } from "@/data/content";
import { farmImages } from "@/data/images";

export function WhyDragonFruit() {
  return (
    <section className="section">
      <div className="container-page grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Why dragon fruit"
            title="Easy to love, easy to eat"
            description="It is a genuinely good everyday fruit: light, refreshing and quick to prepare. Halve it, scoop it with a spoon, and that is the whole recipe."
          />

          <Reveal delay={140} className="mt-10">
            <FarmImage
              src={farmImages.fruitMacro}
              alt="A halved dragon fruit resting on a wooden board, flesh flecked with fine black seeds"
              className="aspect-4/3 w-full"
              sizes="(max-width: 1024px) 100vw, 38vw"
            />
          </Reveal>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-organic border sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <Reveal
              as="li"
              key={benefit.title}
              delay={index * 90}
              className="bg-surface p-8 outline outline-border sm:p-9"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-accent/8 text-accent">
                <benefit.icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-6 text-xl">{benefit.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>

      <p className="container-page mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Dragon fruit is food, not medicine. We describe how it tastes and how
        people enjoy it, and we make no claims about treating or preventing any
        health condition.
      </p>
    </section>
  );
}
