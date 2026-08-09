import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

import { CtaAnchor } from "@/components/common/cta-link";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { FarmMap } from "@/components/contact/farm-map";
import { PageHero } from "@/components/layout/page-hero";
import { socialIcons } from "@/components/layout/social-icons";
import {
  FARM_NAME,
  farmContact,
  farmHours,
  mailtoUrl,
  socialLinks,
  telUrl,
  whatsappUrl,
} from "@/data/farm";
import { farmImages } from "@/data/images";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Phone, WhatsApp, email and directions for ${FARM_NAME}. Get in touch about orders, bulk supply or a farm visit.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${FARM_NAME}`,
    description: "Phone, WhatsApp, email and directions to the farm.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Talk to us"
        title="Get in touch"
        description="Orders, bulk supply, farm visits or a question about a variety — there is a person on the farm at the other end of every message."
        image={farmImages.farmStory}
        imageAlt="The farm rows in soft morning light"
      >
        <CtaAnchor
          href={whatsappUrl("general")}
          target="_blank"
          variant="accent"
          size="lg"
        >
          <MessageCircle aria-hidden />
          Message on WhatsApp
        </CtaAnchor>
      </PageHero>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Reach us" title="Contact details" />

            <Reveal delay={100}>
              <ul className="mt-9 flex flex-col gap-7">
                <li className="flex items-start gap-4">
                  <Phone
                    className="mt-1 size-5 shrink-0 text-leaf"
                    aria-hidden
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      Phone
                    </p>
                    <a
                      href={telUrl}
                      className="mt-1.5 block text-lg transition-colors hover:text-accent"
                    >
                      {farmContact.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <MessageCircle
                    className="mt-1 size-5 shrink-0 text-leaf"
                    aria-hidden
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      WhatsApp
                    </p>
                    <a
                      href={whatsappUrl("general")}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-1.5 block text-lg transition-colors hover:text-accent"
                    >
                      Start a chat
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Usually the fastest way to reach us.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail
                    className="mt-1 size-5 shrink-0 text-leaf"
                    aria-hidden
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      Email
                    </p>
                    <a
                      href={mailtoUrl}
                      className="mt-1.5 block text-lg break-all transition-colors hover:text-accent"
                    >
                      {farmContact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <MapPin
                    className="mt-1 size-5 shrink-0 text-leaf"
                    aria-hidden
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      The farm
                    </p>
                    <address className="mt-1.5 text-lg not-italic">
                      {farmContact.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Clock
                    className="mt-1 size-5 shrink-0 text-leaf"
                    aria-hidden
                  />
                  <div className="w-full">
                    <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      Hours
                    </p>
                    <dl className="mt-2">
                      {farmHours.map((entry) => (
                        <div
                          key={entry.label}
                          className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b py-2.5 text-sm last:border-b-0"
                        >
                          <dt className="text-muted-foreground">
                            {entry.label}
                          </dt>
                          <dd className="text-right">{entry.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>

              <div className="mt-9 border-t pt-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  Follow the season
                </p>
                <ul className="mt-4 flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = socialIcons[social.icon];
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${FARM_NAME} on ${social.label}`}
                          className="flex size-11 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-leaf hover:text-leaf"
                        >
                          <Icon className="size-4" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-10">
            <Reveal>
              <FarmMap />
            </Reveal>

            <Reveal
              delay={100}
              className="rounded-organic border bg-surface p-7 sm:p-10"
            >
              <h2 className="text-2xl sm:text-3xl">Send us a message</h2>
              <p className="mt-2.5 text-muted-foreground">
                We read everything that comes in and usually reply within a
                working day.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
