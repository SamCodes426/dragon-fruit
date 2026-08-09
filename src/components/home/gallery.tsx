"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Reveal } from "@/components/common/reveal";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

const spanClasses = {
  portrait: "sm:row-span-2 aspect-3/4",
  landscape: "aspect-4/3",
  square: "aspect-square",
} as const;

/**
 * Masonry-ish gallery with a self-contained lightbox.
 *
 * Rather than pull in a lightbox dependency, this uses a fixed overlay with
 * the three interactions people actually expect: Escape to close, arrow keys
 * to move, and focus returned to the thumbnail that opened it.
 */
export function Gallery() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const triggersRef = React.useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const returnFocusTo = React.useRef<number | null>(null);

  const open = React.useCallback((index: number) => {
    returnFocusTo.current = index;
    setOpenIndex(index);
  }, []);

  const close = React.useCallback(() => setOpenIndex(null), []);

  // Restore focus after the overlay has actually left the DOM — focusing while
  // it is still mounted gets clobbered when React removes the focused element.
  React.useEffect(() => {
    if (openIndex !== null) return;
    const previous = returnFocusTo.current;
    if (previous === null) return;
    returnFocusTo.current = null;
    triggersRef.current[previous]?.focus();
  }, [openIndex]);

  const step = React.useCallback((direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + direction + galleryItems.length) % galleryItems.length;
    });
  }, []);

  React.useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : galleryItems[openIndex];

  return (
    <>
      <ul className="grid auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item, index) => (
          <Reveal
            as="li"
            key={item.id}
            delay={(index % 3) * 90}
            className={cn(
              "relative",
              item.aspect === "portrait" && "sm:row-span-2",
            )}
          >
            <button
              type="button"
              ref={(node) => {
                triggersRef.current[index] = node;
              }}
              onClick={() => open(index)}
              aria-haspopup="dialog"
              className={cn(
                "group relative block h-full w-full overflow-hidden rounded-organic bg-muted",
                spanClasses[item.aspect],
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                unoptimized={item.src.endsWith(".svg")}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-organic)] group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-left text-sm text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {item.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.caption} — image ${(openIndex ?? 0) + 1} of ${galleryItems.length}`}
          className="fixed inset-0 z-100 flex flex-col bg-forest-deep/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-sm text-cream/70">
              {(openIndex ?? 0) + 1} / {galleryItems.length}
            </p>
            <button
              type="button"
              ref={closeRef}
              onClick={close}
              aria-label="Close gallery"
              className="flex size-11 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-2 z-2 flex size-11 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream sm:left-4"
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>

            <div className="relative h-full w-full max-w-5xl">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                unoptimized={active.src.endsWith(".svg")}
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-2 z-2 flex size-11 items-center justify-center rounded-full text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream sm:right-4"
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </div>

          <p className="px-5 pb-8 text-center text-sm text-cream/75 sm:px-8">
            {active.caption}
          </p>
        </div>
      ) : null}
    </>
  );
}
