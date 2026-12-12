"use client";

import { useCallback, useSyncExternalStore } from "react";

// Drafts typed in this tab, kept in sessionStorage so a reload or a trip to another page doesn't
// lose them. The in-memory copy keeps the text when storage is unavailable or full.
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(key: string): string {
  const typed = memory.get(key);

  if (typed !== undefined) return typed;

  try {
    return window.sessionStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function write(key: string, value: string) {
  memory.set(key, value);

  try {
    if (value) window.sessionStorage.setItem(key, value);
    else window.sessionStorage.removeItem(key);
  } catch {
    // Draft persistence is a convenience.
  }

  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/**
 * The draft stored under `key` and a setter that saves it. It is empty on the server and during
 * hydration, then reads the tab's storage, so the server HTML always matches the first render.
 */
export function useSessionDraft(
  key: string,
): [string, (value: string) => void] {
  const draft = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "",
  );
  const setDraft = useCallback((value: string) => write(key, value), [key]);

  return [draft, setDraft];
}
