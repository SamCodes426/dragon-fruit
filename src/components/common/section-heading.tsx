import * as React from "react";

import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  as?: "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
};

/** The single heading treatment used by every section, so rhythm stays even. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  as: Tag = "h2",
  className,
  children,
}: SectionHeadingProps) {
  const inverse = tone === "inverse";

  return (
    <Reveal
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase",
            inverse ? "text-sage" : "text-accent",
          )}
        >
          <span
            aria-hidden
            className={cn("h-px w-6", inverse ? "bg-sage/50" : "bg-accent/40")}
          />
          {eyebrow}
        </span>
      ) : null}

      <Tag
        className={cn(
          "text-display-sm text-balance sm:text-display",
          inverse ? "text-cream" : "text-foreground",
        )}
      >
        {title}
      </Tag>

      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lg leading-relaxed text-pretty",
            align === "center" && "mx-auto",
            inverse ? "text-sage" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </Reveal>
  );
}
