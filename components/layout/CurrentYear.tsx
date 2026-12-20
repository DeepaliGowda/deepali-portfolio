"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Current year without making the page dynamic: prerendered HTML leaves it empty and the
 * browser fills it in on hydration, so the footer never goes stale between deploys.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => "",
  );
  return <span className="inline-block min-w-[2.25em]">{year}</span>;
}
