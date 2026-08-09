import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { FARM_NAME, farmContact, mailtoUrl } from "@/data/farm";
import { farmImages } from "@/data/images";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${FARM_NAME} handles the information you share through this website.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="What we collect when you use this site, why we collect it, and what we do with it."
        image={farmImages.textureGreen}
        imageAlt=""
      />

      <section className="section">
        <div className="container-page container-prose prose-farm">
          <p className="rounded-2xl bg-muted px-5 py-4 text-sm text-foreground">
            <strong>Template notice —</strong> this policy is a starting point,
            not legal advice. Have it reviewed against the law that applies to
            you (in India, the Digital Personal Data Protection Act, 2023, and
            the IT Rules; elsewhere, GDPR or your local equivalent) and replace
            every bracketed placeholder before publishing.
          </p>

          <h2 className="mt-12 text-2xl text-foreground">What we collect</h2>
          <p>
            When you submit an order request, farm visit request, bulk enquiry
            or contact message, we collect the details you type into that form:
            typically your name, phone number, email address, delivery address
            and whatever you write in the message field.
          </p>
          <p>
            We do not ask for payment details on this website, and no payment is
            taken here.
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Why we collect it</h2>
          <p>
            Solely to respond to you: to confirm availability and pricing, to
            arrange harvest and delivery, to schedule a farm visit, or to answer
            your question. We do not sell your information, and we do not share
            it with anyone except a delivery partner where that is needed to get
            your order to you.
          </p>

          <h2 className="mt-10 text-2xl text-foreground">
            How long we keep it
          </h2>
          <p>
            [PLACEHOLDER — state your retention period, for example: order
            records for the current and previous season; enquiries that do not
            become orders for six months.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">
            Cookies and analytics
          </h2>
          <p>
            [PLACEHOLDER — this site as delivered sets no cookies and runs no
            analytics or tracking scripts. If you add analytics, advertising
            pixels or embedded maps, describe them here and add a consent banner
            where the law requires one.]
          </p>

          <h2 className="mt-10 text-2xl text-foreground">Your rights</h2>
          <p>
            You can ask us what information we hold about you, ask us to correct
            it, or ask us to delete it. Write to{" "}
            <a
              href={mailtoUrl}
              className="text-accent underline-offset-4 hover:underline"
            >
              {farmContact.email}
            </a>{" "}
            and we will respond within a reasonable period.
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
