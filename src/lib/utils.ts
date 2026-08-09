import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's stock scales. Our custom theme keys have
 * to be declared, or it misclassifies them and silently drops the "losing"
 * class — e.g. `text-display-sm` disappearing from `cn("text-display-sm
 * sm:text-display text-balance")`, leaving headings at the browser default.
 *
 * Keep this in sync with the `@theme` block in `src/app/globals.css`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display-sm", "display", "display-lg", "display-xl"] },
      ],
      rounded: [{ rounded: ["organic"] }],
      "shadow-color": [],
      shadow: [{ shadow: ["lift", "float"] }],
    },
  },
});

/**
 * Merge conditional class names, letting later Tailwind utilities win over
 * earlier conflicting ones (`cn("p-2", "p-4")` -> `"p-4"`).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Absolute URL builder for metadata, emails and redirects. */
export function absoluteUrl(path: string, base: string): string {
  return new URL(path, base).toString();
}

export function formatDate(
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
  locale = "en-US",
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

/** Narrow an unknown thrown value to a message without losing information. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  try {
    return JSON.stringify(error);
  } catch {
    return "An unknown error occurred";
  }
}
