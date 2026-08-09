import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { socialIcons } from "@/components/layout/social-icons";
import {
  FARM_DESCRIPTION,
  FARM_NAME,
  FARM_TAGLINE,
  farmContact,
  footerNav,
  mailtoUrl,
  socialLinks,
  telUrl,
  whatsappUrl,
} from "@/data/farm";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { title: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-sage uppercase">
        {title}
      </h3>
      <ul className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.title}>
            <Link
              href={link.href}
              className="text-sm text-cream/70 transition-colors hover:text-cream"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain mt-auto bg-forest-deep text-cream">
      <div className="relative z-2 container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo name={FARM_NAME} tagline={FARM_TAGLINE} tone="inverse" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
              {FARM_DESCRIPTION}
            </p>

            <ul className="mt-7 flex gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${FARM_NAME} on ${social.label}`}
                      className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-cream/50 hover:text-cream"
                    >
                      <Icon className="size-4" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <FooterColumn title="Explore" links={footerNav.explore} />
          <FooterColumn title="Customers" links={footerNav.customers} />

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-sage uppercase">
              Reach us
            </h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm">
              <li>
                <a
                  href={telUrl}
                  className="flex items-start gap-3 text-cream/70 transition-colors hover:text-cream"
                >
                  <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {farmContact.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl("general")}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-3 text-cream/70 transition-colors hover:text-cream"
                >
                  <MessageCircle
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden
                  />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={mailtoUrl}
                  className="flex items-start gap-3 text-cream/70 transition-colors hover:text-cream"
                >
                  <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {farmContact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/70">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                <address className="not-italic">
                  {farmContact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-cream/50">
            © {year} {FARM_NAME}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-cream/50 transition-colors hover:text-cream/90"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
