import type { Metadata } from "next";

import { CtaLink } from "@/components/common/cta-link";
import { LogoMark } from "@/components/layout/logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="grain flex min-h-[80svh] flex-col items-center justify-center bg-forest-deep px-6 py-32 text-center">
      <div className="relative z-2 flex flex-col items-center">
        <LogoMark className="size-14" />
        <p className="mt-8 font-mono text-xs font-semibold tracking-[0.24em] text-sage uppercase">
          Error 404
        </p>
        <h1 className="mt-5 max-w-xl text-display-sm text-balance text-cream sm:text-display">
          This row doesn&apos;t lead anywhere
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-pretty text-cream/70">
          The page you were looking for has been moved or never existed.
          Let&apos;s get you back to the fruit.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <CtaLink href="/" variant="accent" size="lg">
            Back to home
          </CtaLink>
          <CtaLink href="/order" variant="inverse" size="lg">
            Order dragon fruit
          </CtaLink>
        </div>
      </div>
    </div>
  );
}
