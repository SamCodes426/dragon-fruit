import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

const accentRing = {
  flesh: "bg-flesh/10 text-flesh-deep",
  cream: "bg-leaf/10 text-leaf",
  gold: "bg-clay/12 text-bark",
} as const;

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-organic border bg-surface">
      <div className="relative">
        <FarmImage
          src={product.image}
          alt={product.imageAlt}
          rounded={false}
          className="aspect-4/3 w-full"
          imageClassName="transition-transform duration-700 ease-[var(--ease-organic)] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 30vw"
        />
        <span
          className={cn(
            "absolute top-4 left-4 rounded-full px-3 py-1.5 text-[0.6875rem] font-semibold tracking-wide backdrop-blur-sm",
            product.available
              ? "bg-cream/90 text-leaf"
              : "bg-forest-deep/80 text-cream/90",
          )}
        >
          {product.available ? "Available now" : "Out of season"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span
          className={cn(
            "self-start rounded-full px-3 py-1 text-[0.6875rem] font-semibold tracking-wide",
            accentRing[product.accent],
          )}
        >
          {product.tagline}
        </span>

        <h3 className="mt-4 text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.variety}</p>

        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
              Taste
            </dt>
            <dd className="mt-1.5">{product.tasteNotes}</dd>
          </div>

          <div>
            <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
              Order sizes
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {product.weights.map((weight) => (
                <span
                  key={weight}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                >
                  {weight}
                </span>
              ))}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
              Price
            </dt>
            <dd className="mt-1.5">
              {product.pricePerKg === null ? (
                <>
                  <span className="text-lg">Price on request</span>
                  <span className="block text-xs text-muted-foreground">
                    Rates move with the season — we confirm before picking.
                  </span>
                </>
              ) : (
                <>
                  <span className="text-lg">₹{product.pricePerKg}</span>
                  <span className="text-sm text-muted-foreground"> / kg</span>
                </>
              )}
            </dd>
          </div>
        </dl>

        {!product.available ? (
          <p className="mt-6 rounded-2xl bg-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            {product.availabilityNote}
          </p>
        ) : null}

        <div className="mt-7 pt-1">
          <CtaLink
            href={{ pathname: "/order", query: { product: product.id } }}
            variant={product.available ? "accent" : "outline"}
            className="w-full"
          >
            {product.available ? "Order this variety" : "Join the waitlist"}
            <ArrowRight aria-hidden />
          </CtaLink>
        </div>
      </div>
    </article>
  );
}
