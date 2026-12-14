"use client";

import type { Locale } from "../lib/locale-shared";

import { FC } from "react";
import { useLocale } from "next-intl";

import { useMounted } from "../lib/use-mounted";

export interface LocalFormattedDateProps {
  value: string;
  format: (iso: string, locale: Locale) => string;
  minWidthClass: string;
}

// Formats after mount so the output uses the browser's time zone (the language
// follows the picker), avoiding a server/client hydration mismatch.
export const LocalFormattedDate: FC<LocalFormattedDateProps> = ({
  value,
  format,
  minWidthClass,
}) => {
  const locale = useLocale();
  const mounted = useMounted();
  const formatted = mounted ? format(value, locale) : null;

  if (!value) return <>—</>;

  return (
    <span
      className={`inline-block ${minWidthClass} transition-opacity duration-150 ${
        formatted ? "opacity-100" : "opacity-0"
      }`}
    >
      {formatted || " "}
    </span>
  );
};
