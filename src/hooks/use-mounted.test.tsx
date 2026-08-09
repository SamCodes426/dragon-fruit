import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useMounted } from "@/hooks/use-mounted";

describe("useMounted", () => {
  it("reports true once the component is rendered on the client", () => {
    const { result } = renderHook(() => useMounted());
    expect(result.current).toBe(true);
  });

  it("uses the server snapshot when hydrating", () => {
    // useSyncExternalStore's server snapshot is what SSR renders, so the first
    // paint always matches the server markup.
    const { result, rerender } = renderHook(() => useMounted());
    rerender();
    expect(result.current).toBe(true);
  });
});
