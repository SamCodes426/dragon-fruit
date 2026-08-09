import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { CtaAnchor, CtaLink } from "@/components/common/cta-link";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import {
  farmContact,
  farmHours,
  mailtoUrl,
  telUrl,
  whatsappUrl,
} from "@/data/farm";

export function ContactCta() {
  return (
    <section id="contact" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Talk to us"
            title="We're easiest to reach on WhatsApp"
            description="Questions about a variety, a delivery, a bulk requirement or a visit — send a message and a person on the farm will reply."
          />

          <Reveal delay={120} className="mt-9 flex flex-wrap gap-3">
            <CtaAnchor
              href={whatsappUrl("general")}
              target="_blank"
              variant="accent"
              size="lg"
            >
              <MessageCircle aria-hidden />
              Message on WhatsApp
            </CtaAnchor>
            <CtaLink href="/contact" variant="outline" size="lg">
              All contact details
              <ArrowRight aria-hidden />
            </CtaLink>
          </Reveal>
        </div>

        <Reveal
          delay={100}
          className="rounded-organic border bg-surface p-8 sm:p-10"
        >
          <ul className="flex flex-col gap-6">
            <li className="flex items-start gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-leaf" aria-hidden />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                  Phone
                </p>
                <a
                  href={telUrl}
                  className="mt-1 block transition-colors hover:text-accent"
                >
                  {farmContact.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-leaf" aria-hidden />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                  Email
                </p>
                <a
                  href={mailtoUrl}
                  className="mt-1 block break-all transition-colors hover:text-accent"
                >
                  {farmContact.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-leaf" aria-hidden />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                  The farm
                </p>
                <address className="mt-1 not-italic">
                  {farmContact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </li>
          </ul>

          <dl className="mt-8 border-t pt-6">
            {farmHours.map((entry) => (
              <div
                key={entry.label}
                className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-2 text-sm"
              >
                <dt className="text-muted-foreground">{entry.label}</dt>
                <dd className="text-right">{entry.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
