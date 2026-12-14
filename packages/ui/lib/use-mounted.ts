import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and during hydration, true afterwards on the client.
 * For output that depends on the browser (time zone, clock, theme) so the first
 * client render matches the server HTML. Prefer this over a `useState` +
 * `useEffect` mounted flag.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
