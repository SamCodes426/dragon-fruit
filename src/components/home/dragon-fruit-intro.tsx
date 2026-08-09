import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { varieties } from "@/data/content";

export function DragonFruitIntro() {
  return (
    <section id="dragon-fruit" className="grain bg-muted section">
      <div className="relative z-2 container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow="Meet the dragon fruit"
            title="A cactus fruit, and easily the most striking thing we grow"
            description="Dragon fruit — pitaya — is the fruit of a climbing cactus originally from Central America, now grown across South and South-East Asia. It grows on trailing arms trained over posts, flowers for a single night, and sets fruit within days of pollination."
          />
          <Reveal delay={120} className="hidden lg:block">
            <CtaLink href="/dragon-fruit" variant="outline">
              Read the full guide
              <ArrowRight aria-hidden />
            </CtaLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {varieties.map((variety, index) => (
            <Reveal
              as="li"
              key={variety.id}
              delay={index * 110}
              className="group flex flex-col overflow-hidden rounded-organic border bg-surface"
            >
              <FarmImage
                src={variety.image}
                alt={variety.imageAlt}
                rounded={false}
                className="aspect-5/4 w-full"
                imageClassName="transition-transform duration-700 ease-[var(--ease-organic)] group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-2xl">{variety.name}</h3>
                <dl className="mt-5 flex flex-1 flex-col gap-3.5 text-sm">
                  {[
                    { term: "Skin", detail: variety.skin },
                    { term: "Flesh", detail: variety.flesh },
                    { term: "Taste", detail: variety.taste },
                    { term: "Texture", detail: variety.texture },
                    { term: "Best for", detail: variety.bestFor },
                  ].map((row) => (
                    <div
                      key={row.term}
                      className="grid grid-cols-[5.5rem_1fr] gap-3"
                    >
                      <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                        {row.term}
                      </dt>
                      <dd className="leading-relaxed text-foreground/85">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120} className="mt-10 lg:hidden">
          <CtaLink
            href="/dragon-fruit"
            variant="outline"
            className="w-full sm:w-auto"
          >
            Read the full guide
            <ArrowRight aria-hidden />
          </CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
