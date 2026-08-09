import "@testing-library/jest-dom/vitest";

import { afterEach, vi } from "vitest";

// Server-side modules opt into `// @vitest-environment node`, where none of the
// DOM setup below applies.
const isDom = typeof window !== "undefined";

if (isDom) {
  const { cleanup } = await import("@testing-library/react");

  // Testing Library's auto-cleanup only registers with global test hooks; we
  // opt out of Vitest globals, so unmount explicitly between tests.
  afterEach(() => {
    cleanup();
  });

  // jsdom implements neither of these, and both are used by the UI layer.
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      // Legacy API — next-themes still reaches for it.
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  if (typeof window.ResizeObserver === "undefined") {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  }
}
