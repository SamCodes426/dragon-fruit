"use client";

import { useEffect } from "react";

import "./globals.css";

/**
 * Catches errors thrown by the root layout itself. It replaces the entire
 * document, so it must render its own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root layout error", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          The application crashed
        </h1>
        <p className="max-w-md text-muted-foreground">
          A fatal error occurred while rendering the root layout.
          {error.digest ? ` Reference: ${error.digest}` : ""}
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
