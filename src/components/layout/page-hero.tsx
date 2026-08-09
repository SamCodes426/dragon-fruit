import * as React from "react";

import { FarmImage } from "@/components/common/farm-image";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
  className?: string;
};

/**
 * The dark banner every inner page opens with.
 *
 * Two jobs: set the tone for the page, and guarantee the transparent state of
 * the fixed header always sits on a dark background.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("relative isolate bg-forest-deep", className)}>
      <FarmImage
        src={image}
        alt={imageAlt}
        rounded={false}
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full"
        imageClassName="opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/35"
      />
      {/* Top scrim, so the fixed header stays legible over a bright sky. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-forest-deep/60 to-transparent"
      />

      <div className="relative z-2 container-page pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-sage uppercase">
            <span aria-hidden className="h-px w-6 bg-sage/50" />
            {eyebrow}
          </span>
          <h1 className="mt-5 text-display text-balance text-cream sm:text-display-lg">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-cream/75">
            {description}
          </p>
          {children ? (
            <div className="mt-9 flex flex-wrap gap-3">{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
