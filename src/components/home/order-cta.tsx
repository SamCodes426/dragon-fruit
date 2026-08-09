import { ArrowRight, MessageCircle } from "lucide-react";

import { CtaAnchor, CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/common/reveal";
import { whatsappUrl } from "@/data/farm";

export function OrderCta() {
  return (
    <section className="section-sm">
      <div className="container-page">
        <Reveal className="grain relative overflow-hidden rounded-organic bg-forest px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="relative z-2">
            <h2 className="mx-auto max-w-2xl text-display-sm text-balance text-cream sm:text-display">
              Tell us what you need, and we&apos;ll pick it for you
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty text-cream/70">
              Send an order request and we&apos;ll confirm availability, the
              harvest date and the price before anything is cut. No payment is
              taken online.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <CtaLink href="/order" variant="accent" size="lg">
                Place an order request
                <ArrowRight aria-hidden />
              </CtaLink>
              <CtaAnchor
                href={whatsappUrl("order")}
                target="_blank"
                variant="inverse"
                size="lg"
              >
                <MessageCircle aria-hidden />
                Order on WhatsApp
              </CtaAnchor>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
