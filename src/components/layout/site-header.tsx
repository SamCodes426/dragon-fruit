"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { CtaLink } from "@/components/common/cta-link";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { FARM_NAME, FARM_TAGLINE, mainNav } from "@/data/farm";
import { cn } from "@/lib/utils";

/**
 * Fixed header that starts transparent over each page's dark hero band and
 * settles into a solid bar once the user scrolls. Every page renders a dark
 * hero, so the transparent state always has enough contrast.
 */
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Read scroll position as an external store rather than mirroring it into
  // state from an effect — no cascading render on mount.
  const scrolled = React.useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false,
  );

  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-80 transition-[background-color,box-shadow,border-color] duration-500 ease-[var(--ease-organic)]",
          solid
            ? "border-b bg-cream/92 shadow-[0_1px_24px_-12px_rgb(35_32_28/0.35)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-18 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            aria-label={`${FARM_NAME} — home`}
            className="rounded-lg py-1"
          >
            <Logo
              name={FARM_NAME}
              tagline={FARM_TAGLINE}
              tone={solid ? "default" : "inverse"}
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                        solid
                          ? "text-foreground/75 hover:text-foreground"
                          : "text-cream/80 hover:text-cream",
                        active && (solid ? "text-accent" : "text-cream"),
                      )}
                    >
                      {item.title}
                      {active ? (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-x-3.5 -bottom-0.5 h-px",
                            solid ? "bg-accent" : "bg-cream/70",
                          )}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <CtaLink
              href="/order"
              variant={solid ? "accent" : "inverse"}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Order fresh fruit
            </CtaLink>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "lg:hidden",
                !solid && "text-cream hover:bg-cream/12",
              )}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden />
            </Button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentPath={pathname}
      />
    </>
  );
}
