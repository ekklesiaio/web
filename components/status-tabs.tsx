"use client";

import type { Key } from "react";

import { useEffect, useRef } from "react";
import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import clsx from "clsx";

// Same segmented-control treatment as ThemeSwitch: HeroUI's ToggleButton reads
// its colors from --toggle-button-* variables, set here to the --segment
// tokens. The selected label is heading-colored (not accent, as the theme
// switch's icons are) so the accent count pill carries the emphasis.
const segmentButton = clsx(
  "h-[34px] shrink-0 gap-2 rounded-[7px] px-3.5 text-sm font-semibold max-md:h-10",
  "[--toggle-button-bg:transparent] [--toggle-button-bg-hover:transparent] [--toggle-button-bg-pressed:transparent]",
  "[--toggle-button-fg:var(--muted)] hover:[--toggle-button-fg:var(--foreground)]",
  "[--toggle-button-bg-selected:var(--segment-selected)] [--toggle-button-bg-selected-hover:var(--segment-selected)] [--toggle-button-bg-selected-pressed:var(--segment-selected)]",
  "[--toggle-button-fg-selected:var(--heading)] data-[selected=true]:shadow-segment",
  // The count pill: accent when its segment is selected, quiet otherwise.
  "[&_[data-count]]:bg-border [&_[data-count]]:text-foreground",
  "data-[selected=true]:[&_[data-count]]:bg-accent data-[selected=true]:[&_[data-count]]:text-accent-foreground",
);

// Status tabs with a count pill each (Groups, Members, Guests, Users). Labels are passed
// in already translated, so the caller owns its message namespace.
export function StatusTabs<TKey extends string>({
  ariaLabel,
  options,
  value,
  counts,
  highlighted,
  onChange,
}: {
  ariaLabel: string;
  options: readonly { key: TKey; label: string }[];
  value: TKey;
  /** A tab with no entry shows no count pill (a link tab such as the care calendar). */
  counts: Partial<Record<TKey, number>>;
  /** Tabs whose count is a call to action (gold, navy text) while above 0. */
  highlighted?: readonly TKey[];
  onChange: (value: TKey) => void;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const handleSelectionChange = (keys: Set<Key>) => {
    const [next] = keys;

    if (typeof next === "string") onChange(next as TKey);
  };

  // On a phone the strip scrolls sideways. A fade on the edge that still has tabs behind it says
  // so (set on the element as data attributes, read by the mask classes below), and the selected
  // tab is brought into view so a later tab never loads hidden.
  useEffect(() => {
    const group = groupRef.current;

    if (!group) return;

    const update = () => {
      const max = group.scrollWidth - group.clientWidth;

      group.dataset.fadeStart = String(group.scrollLeft > 1);
      group.dataset.fadeEnd = String(group.scrollLeft < max - 1);
    };
    const selected = group.querySelector<HTMLElement>('[data-selected="true"]');

    if (selected) {
      group.scrollLeft =
        selected.offsetLeft - (group.clientWidth - selected.offsetWidth) / 2;
    }

    update();
    group.addEventListener("scroll", update, { passive: true });

    const observer = new ResizeObserver(update);

    observer.observe(group);

    return () => {
      group.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [value, options.length]);

  return (
    <ToggleButtonGroup
      ref={groupRef}
      disallowEmptySelection
      aria-label={ariaLabel}
      className="relative max-w-full justify-start gap-0.5 overflow-x-auto rounded-[10px] border border-border bg-segment p-[3px] data-[fade-end=true]:mask-r-from-[calc(100%-2rem)] data-[fade-start=true]:mask-l-from-[calc(100%-2rem)]"
      selectedKeys={[value]}
      onSelectionChange={handleSelectionChange}
    >
      {options.map(({ key, label }) => (
        <ToggleButton key={key} className={segmentButton} id={key}>
          {label}
          {counts[key] !== undefined && (
            <span
              data-count
              className="rounded-full px-[7px] py-px text-xs font-semibold tabular-nums data-[highlight=true]:bg-gold-500! data-[highlight=true]:text-navy-900!"
              data-highlight={
                highlighted?.includes(key) && (counts[key] ?? 0) > 0
              }
            >
              {counts[key]}
            </span>
          )}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
