"use client";

import { useLinkStatus } from "next/link";

/**
 * Put inside a `next/link` (which must be `relative`): while that link's navigation is in flight
 * it draws a pulsing gold bar over the link's bottom edge, so the click visibly registers even
 * when the page keeps showing the old content until the new one is ready.
 */
export function LinkPending() {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden="true"
      className={
        pending
          ? "absolute inset-x-0 -bottom-[3px] h-[3px] animate-pulse bg-gold-500"
          : "hidden"
      }
    />
  );
}
