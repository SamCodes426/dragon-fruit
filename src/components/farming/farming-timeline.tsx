import { Reveal } from "@/components/common/reveal";
import { farmingStages } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * The nine stages of the season.
 *
 * Mobile: a single rail down the left, marker sitting on the line.
 * Desktop (lg+): the rail runs down the centre and cards alternate sides.
 *
 * Both children are placed explicitly with `col-start` / `row-start` rather
 * than relying on auto-placement, so the alternating layout can't shuffle the
 * text into the narrow marker column.
 */
export function FarmingTimeline({
  tone = "default",
}: {
  tone?: "default" | "inverse";
}) {
  const inverse = tone === "inverse";

  return (
    <ol className="relative mt-14">
      <div
        aria-hidden
        className={cn(
          "absolute top-2 bottom-2 left-6 w-px -translate-x-1/2 lg:left-1/2",
          inverse ? "bg-cream/15" : "bg-border",
        )}
      />

      {farmingStages.map((stage, index) => {
        const alignRight = index % 2 === 1;

        return (
          <Reveal
            as="li"
            key={stage.id}
            delay={40}
            className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-10 last:pb-0 sm:gap-x-6 lg:grid-cols-[1fr_3rem_1fr] lg:gap-x-8 lg:pb-14"
          >
            <div className="relative z-2 col-start-1 row-start-1 flex justify-center lg:col-start-2">
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-full border",
                  inverse
                    ? "border-cream/20 bg-forest text-sage"
                    : "border-border bg-surface text-leaf",
                )}
              >
                <stage.icon className="size-5" aria-hidden />
              </span>
            </div>

            <div
              className={cn(
                "col-start-2 row-start-1 pt-1.5",
                alignRight
                  ? "lg:col-start-3 lg:pt-2"
                  : "lg:col-start-1 lg:pt-2 lg:text-right",
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs font-semibold tracking-[0.18em]",
                  inverse ? "text-sage/70" : "text-accent",
                )}
              >
                {stage.step}
              </span>
              <h3
                className={cn(
                  "mt-2 text-xl sm:text-2xl",
                  inverse && "text-cream",
                )}
              >
                {stage.title}
              </h3>
              <p
                className={cn(
                  "mt-3 max-w-md text-[0.9375rem] leading-relaxed",
                  alignRight ? "lg:mr-auto" : "lg:ml-auto",
                  inverse ? "text-cream/65" : "text-muted-foreground",
                )}
              >
                {stage.description}
              </p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
