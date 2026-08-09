import { ChevronDown, MessageCircle } from "lucide-react";

import { CtaAnchor } from "@/components/common/cta-link";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { whatsappUrl } from "@/data/farm";
import { faqs } from "@/data/faqs";

/**
 * Native `<details>` elements: keyboard accessible, findable with in-page
 * search, and expanded correctly for crawlers — with no JavaScript at all.
 */
export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Questions"
            title="Things people ask us"
            description="If your question isn't here, message us — we'd rather answer it directly."
          />
          <Reveal delay={140} className="mt-8">
            <CtaAnchor
              href={whatsappUrl("general")}
              target="_blank"
              variant="outline"
            >
              <MessageCircle aria-hidden />
              Ask us on WhatsApp
            </CtaAnchor>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <ul className="border-t">
            {faqs.map((faq) => (
              <li key={faq.question} className="border-b">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span className="text-pretty">{faq.question}</span>
                    <ChevronDown
                      aria-hidden
                      className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <p className="pr-10 pb-6 leading-relaxed text-pretty text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
