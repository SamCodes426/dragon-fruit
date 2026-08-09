import { CalendarRange, Sprout } from "lucide-react";

import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/common/section-heading";
import {
  availability,
  availabilityUpdatedOn,
  harvestSeason,
  statusLabels,
  type AvailabilityStatus,
} from "@/data/availability";
import { cn } from "@/lib/utils";

const statusStyles: Record<AvailabilityStatus, string> = {
  harvesting: "bg-leaf/12 text-leaf",
  limited: "bg-clay/15 text-bark",
  "out-of-season": "bg-muted text-muted-foreground",
};

const dotStyles: Record<AvailabilityStatus, string> = {
  harvesting: "bg-leaf",
  limited: "bg-clay",
  "out-of-season": "bg-muted-foreground/40",
};

export function SeasonalAvailability() {
  return (
    <section className="grain bg-muted section-sm">
      <div className="relative z-2 container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <SectionHeading
          eyebrow="What's growing now"
          title="This season, on our rows"
          description={harvestSeason.detail}
        />

        <Reveal delay={120}>
          <ul className="divide-y overflow-hidden rounded-organic border bg-surface">
            {availability.map((entry) => (
              <li
                key={entry.productId}
                className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden
                    className={cn(
                      "size-2 rounded-full",
                      dotStyles[entry.status],
                    )}
                  />
                  <div>
                    <p className="font-medium">{entry.label}</p>
                    <p className="text-sm text-muted-foreground">
                      {entry.note}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold",
                    statusStyles[entry.status],
                  )}
                >
                  {statusLabels[entry.status]}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border bg-surface p-5">
              <CalendarRange
                className="mt-0.5 size-5 shrink-0 text-leaf"
                aria-hidden
              />
              <div>
                <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                  Harvest window
                </dt>
                <dd className="mt-1.5 text-sm">{harvestSeason.window}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border bg-surface p-5">
              <Sprout
                className="mt-0.5 size-5 shrink-0 text-leaf"
                aria-hidden
              />
              <div>
                <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
                  Peak weeks
                </dt>
                <dd className="mt-1.5 text-sm">{harvestSeason.peak}</dd>
              </div>
            </div>
          </dl>

          <p className="mt-4 text-xs text-muted-foreground">
            {availabilityUpdatedOn}. Message us on WhatsApp for today&apos;s
            picking.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
