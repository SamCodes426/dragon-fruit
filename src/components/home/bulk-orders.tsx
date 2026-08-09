import { ArrowRight } from "lucide-react";

import { CtaLink } from "@/components/common/cta-link";
import { FarmImage } from "@/components/common/farm-image";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { bulkBuyers } from "@/data/content";
import { farmImages } from "@/data/images";

export function BulkOrders() {
  return (
    <section id="bulk" className="section-sm">
      <div className="container-page">
        <Reveal className="grid overflow-hidden rounded-organic border lg:grid-cols-2">
          <FarmImage
            src={farmImages.packing}
            alt="Dragon fruit being graded and packed into ventilated cartons for wholesale despatch"
            rounded={false}
            className="min-h-64 w-full lg:min-h-full"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          <div className="bg-surface p-8 sm:p-12 lg:p-14">
            <SectionHeading
              eyebrow="Bulk & wholesale"
              title="Looking for dragon fruit in bulk?"
              description="We supply businesses that care where their fruit comes from. Tell us your volume and schedule, and we'll plan the harvest around it."
            />

            <ul className="mt-8 flex flex-wrap gap-2">
              {bulkBuyers.map((buyer) => (
                <li
                  key={buyer}
                  className="rounded-full bg-muted px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {buyer}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <CtaLink href="/order#bulk-enquiry" variant="primary" size="lg">
                Enquire for bulk orders
                <ArrowRight aria-hidden />
              </CtaLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
