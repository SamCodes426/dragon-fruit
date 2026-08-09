import { describe, expect, it } from "vitest";

import { absoluteUrl, cn, formatDate, getErrorMessage } from "@/lib/utils";

describe("cn", () => {
  it("merges conditional classes", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c");
  });

  it("lets the later Tailwind utility win a conflict", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-sm text-muted-foreground", "text-foreground")).toBe(
      "text-sm text-foreground",
    );
  });

  // Regression: tailwind-merge used to misclassify the custom display scale and
  // strip the base size, leaving every section heading at the browser default
  // below the `sm` breakpoint.
  it("keeps a responsive pair from the custom display scale", () => {
    const result = cn("text-display-sm text-balance sm:text-display");
    expect(result).toContain("text-display-sm");
    expect(result).toContain("sm:text-display");
    expect(result).toContain("text-balance");
  });

  it("still collapses genuinely conflicting display sizes", () => {
    expect(cn("text-display-sm", "text-display-lg")).toBe("text-display-lg");
  });

  it("understands the custom radius and shadow scales", () => {
    expect(cn("rounded-organic", "rounded-full")).toBe("rounded-full");
    expect(cn("shadow-lift", "shadow-float")).toBe("shadow-float");
  });
});

describe("absoluteUrl", () => {
  it("resolves a path against the base origin", () => {
    expect(absoluteUrl("/dashboard", "https://example.com")).toBe(
      "https://example.com/dashboard",
    );
  });
});

describe("formatDate", () => {
  it("formats an ISO string in the given locale", () => {
    expect(
      formatDate("2026-01-15T00:00:00.000Z", undefined, "en-US"),
    ).toContain("2026");
  });
});

describe("getErrorMessage", () => {
  it("unwraps Error instances", () => {
    expect(getErrorMessage(new Error("boom"))).toBe("boom");
  });

  it("passes strings through", () => {
    expect(getErrorMessage("boom")).toBe("boom");
  });

  it("serializes unknown values", () => {
    expect(getErrorMessage({ code: 500 })).toBe('{"code":500}');
  });

  it("falls back when serialization fails", () => {
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(getErrorMessage(circular)).toBe("An unknown error occurred");
  });
});
