"use client";

import { FC } from "react";

import { formatLocalShortDate } from "../lib/format-date";

import { LocalFormattedDate } from "./local-formatted-date";

export interface LocalShortDateProps {
  value: string;
}

export const LocalShortDate: FC<LocalShortDateProps> = ({ value }) => (
  <LocalFormattedDate
    format={formatLocalShortDate}
    minWidthClass="min-w-12"
    value={value}
  />
);
