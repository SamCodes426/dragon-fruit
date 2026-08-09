"use client";

import { CalendarDays, MessageCircle, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { whatsappUrl } from "@/data/farm";
import { cn } from "@/lib/utils";

/**
 * Persistent conversion actions.
 *
 * Desktop: a single WhatsApp button pinned bottom-right, revealed after the
 * hero so it never covers the first impression.
 * Mobile: a three-up bottom bar, which is where thumbs already are. The layout
 * reserves matching space so the bar never sits on top of content.
 */

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function FloatingActions() {
  const pastHero = React.useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 420,
    () => false,
  );

  return (
    <>
      <a
        href={whatsappUrl("order")}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(
          "fixed right-6 bottom-6 z-70 hidden items-center gap-2.5 rounded-full bg-leaf py-3.5 pr-6 pl-5 text-sm font-medium text-cream shadow-float",
          "transition-[opacity,transform,background-color] duration-500 ease-[var(--ease-organic)] hover:bg-forest lg:flex",
          pastHero
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <MessageCircle className="size-5" aria-hidden />
        Order on WhatsApp
      </a>

      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-70 grid grid-cols-3 border-t bg-cream/95 shadow-float backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href={whatsappUrl("order")}
          target="_blank"
          rel="noreferrer noopener"
          className="flex flex-col items-center gap-1 py-3 text-[0.6875rem] font-medium transition-colors hover:bg-muted"
        >
          <MessageCircle className="size-5 text-leaf" aria-hidden />
          WhatsApp
        </a>
        <Link
          href="/order"
          className="flex flex-col items-center gap-1 border-x py-3 text-[0.6875rem] font-medium transition-colors hover:bg-muted"
        >
          <ShoppingBasket className="size-5 text-accent" aria-hidden />
          Order
        </Link>
        <Link
          href="/farm-visit"
          className="flex flex-col items-center gap-1 py-3 text-[0.6875rem] font-medium transition-colors hover:bg-muted"
        >
          <CalendarDays className="size-5 text-forest" aria-hidden />
          Visit farm
        </Link>
      </nav>
    </>
  );
}
