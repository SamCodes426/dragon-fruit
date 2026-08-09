"use client";

import { useSyncExternalStore } from "react";

/** The value never changes after hydration, so there is nothing to subscribe to. */
const noopSubscribe = () => () => {};

/**
 * `false` during SSR and the first client render, `true` afterwards.
 * Use it to gate browser-only UI (theme icons, portals) and avoid hydration
 * mismatches — without the cascading render a `useEffect` + `setState` causes.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
