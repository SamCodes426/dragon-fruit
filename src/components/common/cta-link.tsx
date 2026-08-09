import { type VariantProps } from "class-variance-authority";
import Link from "next/link";
import * as React from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Variants = VariantProps<typeof buttonVariants>;

type CtaLinkProps = Variants &
  Omit<React.ComponentProps<typeof Link>, "href"> & {
    href: React.ComponentProps<typeof Link>["href"];
  };

/**
 * An internal link styled as a button.
 *
 * Anchors must not be nested inside `<button>`, so navigation CTAs use this
 * instead of wrapping `Button`.
 */
export function CtaLink({ className, variant, size, ...props }: CtaLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type CtaAnchorProps = Variants & React.ComponentProps<"a">;

/** The same treatment for external links (WhatsApp, maps, socials). */
export function CtaAnchor({
  className,
  variant,
  size,
  rel = "noreferrer noopener",
  ...props
}: CtaAnchorProps) {
  return (
    <a
      rel={rel}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
