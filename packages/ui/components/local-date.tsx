"use client";

import { FC } from "react";

import { formatLocalDate } from "../lib/format-date";

import { LocalFormattedDate } from "./local-formatted-date";

export interface LocalDateProps {
  value: string;
}

export const LocalDate: FC<LocalDateProps> = ({ value }) => (
  <LocalFormattedDate
    format={formatLocalDate}
    minWidthClass="min-w-24"
    value={value}
  />
);
