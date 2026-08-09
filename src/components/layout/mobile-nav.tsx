"use client";

import { MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { CtaLink } from "@/components/common/cta-link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import {
  FARM_NAME,
  FARM_TAGLINE,
  farmContact,
  mainNav,
  telUrl,
  whatsappUrl,
} from "@/data/farm";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  currentPath: string;
};

export function MobileNav({ open, onClose, currentPath }: MobileNavProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Close on Escape and stop the page behind from scrolling.
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        // `visibility` is discrete, so the delay keeps the panel on screen for
        // the length of the slide-out before it leaves the a11y tree entirely.
        "fixed inset-0 z-90 transition-[visibility] duration-0 lg:hidden",
        open
          ? "pointer-events-auto visible delay-0"
          : "pointer-events-none invisible delay-400",
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-forest-deep/45 backdrop-blur-[2px] transition-opacity duration-400",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal={open}
        aria-label="Site menu"
        className={cn(
          "absolute inset-y-0 right-0 flex w-[min(23rem,88vw)] flex-col bg-cream shadow-float transition-transform duration-400 ease-[var(--ease-organic)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <Logo name={FARM_NAME} tagline={FARM_TAGLINE} />
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
          >
            <X aria-hidden />
          </Button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
          <ul className="flex flex-col">
            {mainNav.map((item) => {
              const active = currentPath === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block border-b py-4 font-display text-2xl transition-colors",
                      active ? "text-accent" : "hover:text-accent",
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 border-t px-6 py-6">
          <CtaLink
            href="/order"
            variant="accent"
            size="lg"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            Order fresh dragon fruit
          </CtaLink>
          <CtaLink
            href="/farm-visit"
            variant="outline"
            size="lg"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
          >
            Visit our farm
          </CtaLink>

          <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
            <a
              href={telUrl}
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone className="size-4" aria-hidden />
              {farmContact.phone}
            </a>
            <a
              href={whatsappUrl("general")}
              target="_blank"
              rel="noreferrer noopener"
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
