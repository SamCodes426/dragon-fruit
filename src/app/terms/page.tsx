import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME, farmContact, mailtoUrl } from "@/data/farm";
import { farmImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you order from or visit ${FARM_NAME}.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & conditions"
        description="The terms that apply when you place an order request, book a farm visit or use this website."
        image={farmImages.texturePink}
        imageAlt=""
      />

      <section className="section">
        <div className="container-page container-prose prose-farm">
          <p className="rounded-2xl bg-muted px-5 py-4 text-sm text-foreground">
            <strong>Template notice —</strong> these terms are a starting point,
            not legal advice. Have them reviewed by a qualified professional and
            replace every bracketed placeholder before publishing.
          </p>

          <h2 className="mt-12 text-2xl text-foreground">
            Orders are requests
          </h2>
          <p>
            Submitting the order form on this site places a{" "}
            <strong>request</strong>, not a confirmed order. A contract is
            formed only once we confirm availability, the harvest date and the
            price with you directly. No payment is collected on this website.
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Pricing</h2>
          <p>
            [PLACEHOLDER — describe how pricing works. Rates for fresh produce
            move with the season and with grade, so state that prices are quoted
            at the time of confirmation and are valid for a stated period.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">
            Availability and substitution
          </h2>
          <p>
            Dragon fruit is a seasonal crop and yields vary. If the variety or
            quantity you asked for is not available, we will tell you and offer
            an alternative or a revised date rather than substituting without
            asking.
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Delivery</h2>
          <p>
            [PLACEHOLDER — state your delivery areas, timelines, charges,
            minimum order value, and what happens if nobody is available to
            receive a delivery.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">
            Cancellations, returns and quality
          </h2>
          <p>
            [PLACEHOLDER — fresh produce is generally exempt from standard
            return rights, but you should state your own policy: how long a
            customer has to report a quality problem, what evidence you need,
            and how you resolve it.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Farm visits</h2>
          <p>
            Visits are by prior arrangement. A working farm carries ordinary
            risks — uneven ground, sun, machinery and spined plants — and
            visitors are asked to follow instructions from farm staff and to
            supervise children at all times. [PLACEHOLDER — add any liability
            wording your insurer or advisor requires.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">
            Information on this site
          </h2>
          <p>
            We describe our fruit and our farming practices as accurately as we
            can. Nothing on this site is medical or dietary advice, and no claim
            is made that dragon fruit treats or prevents any health condition.
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Governing law</h2>
          <p>
            [PLACEHOLDER — state the governing law and the courts that have
            jurisdiction.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Contact</h2>
          <p>
            {FARM_NAME}
            <br />
            {farmContact.addressLines.join(", ")}
            <br />
            {farmContact.phone} ·{" "}
            <a
              href={mailtoUrl}
              className="text-accent underline-offset-4 hover:underline"
            >
              {farmContact.email}
            </a>
          </p>

          <p className="mt-10 text-sm text-muted-foreground">
            Last updated: [PLACEHOLDER — add the date you publish this].
          </p>
        </div>
      </section>
    </>
  );
}
