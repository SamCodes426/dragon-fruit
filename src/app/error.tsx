"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/layout/logo";
import { whatsappUrl } from "@/data/farm";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Replace with your error reporter (Sentry, Datadog, …).
    console.error("Unhandled route error", error);
  }, [error]);

  return (
    <div className="grain flex min-h-[80svh] flex-col items-center justify-center bg-forest-deep px-6 py-32 text-center">
      <div className="relative z-2 flex flex-col items-center">
        <LogoMark className="size-14" />
        <h1 className="mt-8 max-w-xl text-display-sm text-balance text-cream sm:text-display">
          Something went wrong
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-pretty text-cream/70">
          This page failed to load. You can try again without reloading the
          whole site — and if you were placing an order, WhatsApp always works.
        </p>
        {error.digest ? (
          <p className="mt-4 font-mono text-xs text-cream/40">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button variant="accent" size="lg" onClick={reset}>
            Try again
          </Button>
          <a
            href={whatsappUrl("general")}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button variant="inverse" size="lg">
              Message us instead
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
