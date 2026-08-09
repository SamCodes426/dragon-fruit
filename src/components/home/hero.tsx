import { ArrowRight, MapPin } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { farmImages } from "@/data/images";

const heroStats = [
  { label: "Varieties grown", value: "Red · White · Yellow" },
  { label: "Time from cut to crate", value: "Same morning" },
  { label: "Sold", value: "Direct from the farm" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-forest-deep">
      <FarmImage
        src={farmImages.hero}
        alt="Rows of dragon fruit plants on their posts, stretching toward the horizon in early morning light"
        rounded={false}
        priority
        drift
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
        imageClassName="opacity-80"
      />

      {/* Two overlays: vertical for legibility over the copy, horizontal so the
          left column stays dark whatever photograph sits behind it. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-forest-deep/75 via-transparent to-transparent"
      />
      {/* Top scrim: keeps the header and eyebrow legible when the sky in the
          photograph is bright. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-forest-deep/70 to-transparent"
      />

      <div className="relative z-2 container-page pt-32 pb-16 sm:pb-20">
        <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-sage uppercase">
          <span aria-hidden className="h-px w-8 bg-sage/50" />
          Fresh from our farm
        </p>

        <h1 className="mt-6 max-w-4xl text-display-lg text-balance text-cream sm:text-display-xl">
          Naturally grown.
          <span className="text-blush italic"> Freshly harvested.</span>
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-cream/80 sm:text-xl">
          Dragon fruit raised on organic practices, cut on the morning it leaves
          us, and sent straight from our rows to your table.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaLink href="/order" variant="accent" size="lg">
            Order fresh dragon fruit
            <ArrowRight aria-hidden />
          </CtaLink>
          <CtaLink href="/farm-visit" variant="inverse" size="lg">
            Visit our farm
          </CtaLink>
        </div>

        <dl className="mt-14 grid gap-6 border-t border-cream/15 pt-8 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[0.6875rem] font-semibold tracking-[0.16em] text-sage/80 uppercase">
                {stat.label}
              </dt>
              <dd className="mt-2 text-lg text-cream">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 inline-flex items-center gap-2 text-xs text-cream/45">
          <MapPin className="size-3.5" aria-hidden />
          Grown, picked and packed on our own land
        </p>
      </div>
    </section>
  );
}
