import * as React from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-organic border bg-surface p-6 sm:p-8",
        "transition-shadow duration-500 ease-[var(--ease-organic)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn("text-xl leading-snug font-medium sm:text-2xl", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
