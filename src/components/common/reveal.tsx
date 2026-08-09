"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<"div"> & {
  /** Stagger sibling reveals, in milliseconds. */
  delay?: number;
  /** Render as a different element (`li`, `section`, …). */
  as?: "div" | "section" | "li" | "article" | "figure";
};

/**
 * Fades and lifts its children into view once, on scroll.
 *
 * The hidden state is applied from an effect rather than the initial markup,
 * so content is fully visible if JavaScript never runs — and the server HTML
 * always contains the real content for crawlers.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  // `as` makes the element polymorphic, so the ref and props are widened here.
  const Component = Tag as React.ElementType;

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      node.dataset.reveal = "shown";
      return;
    }

    // Anything already on screen at mount reveals immediately; the rest waits.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      node.dataset.reveal = "shown";
      return;
    }

    node.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.reveal = "shown";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      className={cn("reveal", className)}
      style={
        { ...style, "--reveal-delay": `${delay}ms` } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </Component>
  );
}
