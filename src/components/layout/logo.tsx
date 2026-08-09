import { cn } from "@/lib/utils";

/**
 * Brand mark: a stylised dragon fruit — oval body, curling bracts, seeded
 * flesh. Drawn inline so it inherits `currentColor` and never flashes.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      className={cn("size-9", className)}
      fill="none"
    >
      <path
        d="M20 6c2.6-2.2 6-3.4 8.4-2.6.7 2.5-.4 5.6-2.6 8"
        className="fill-leaf/85"
      />
      <path
        d="M20 6C17.4 3.8 14 2.6 11.6 3.4c-.7 2.5.4 5.6 2.6 8"
        className="fill-leaf/85"
      />
      <path
        d="M31.5 13.6c2.9-.6 5.9.2 7.1 2-1.1 2-3.7 3.4-6.6 3.6"
        className="fill-moss/80"
      />
      <path
        d="M8.5 13.6c-2.9-.6-5.9.2-7.1 2 1.1 2 3.7 3.4 6.6 3.6"
        className="fill-moss/80"
      />
      <ellipse cx="20" cy="22.5" rx="11" ry="14" className="fill-flesh" />
      <ellipse
        cx="16.4"
        cy="18.4"
        rx="3.6"
        ry="5"
        className="fill-white/22"
        transform="rotate(-18 16.4 18.4)"
      />
      {[
        [17, 17],
        [22.5, 19],
        [19.5, 23],
        [24, 25],
        [16, 25.5],
        [21, 29],
        [26, 21],
        [14.5, 21],
        [18.5, 31],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="0.95"
          className="fill-forest-deep/70"
        />
      ))}
    </svg>
  );
}

export function Logo({
  className,
  name,
  tagline,
  tone = "default",
}: {
  className?: string;
  name: string;
  tagline?: string;
  tone?: "default" | "inverse";
}) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg tracking-tight sm:text-xl",
            tone === "inverse" ? "text-cream" : "text-foreground",
          )}
        >
          {name}
        </span>
        {tagline ? (
          <span
            className={cn(
              "mt-1 hidden text-[0.6875rem] tracking-[0.14em] uppercase sm:block",
              tone === "inverse" ? "text-sage/80" : "text-muted-foreground",
            )}
          >
            {tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
