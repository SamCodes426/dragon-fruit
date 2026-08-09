import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { experiences } from "@/data/content";

export function ExperienceCards() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {experiences.map((experience, index) => (
        <Reveal
          as="li"
          key={experience.title}
          delay={index * 90}
          className="group overflow-hidden rounded-organic border bg-surface"
        >
          <FarmImage
            src={experience.image}
            alt={experience.imageAlt}
            rounded={false}
            className="aspect-16/10 w-full"
            imageClassName="transition-transform duration-700 ease-[var(--ease-organic)] group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 45vw"
          />
          <div className="p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-leaf/10 text-leaf">
              <experience.icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl sm:text-2xl">{experience.title}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
              {experience.description}
            </p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
