"use client";

import { FC } from "react";

import { formatLocalTime } from "../lib/format-date";

import { LocalFormattedDate } from "./local-formatted-date";

export interface LocalTimeProps {
  value: string;
}

export const LocalTime: FC<LocalTimeProps> = ({ value }) => (
  <LocalFormattedDate
    format={formatLocalTime}
    minWidthClass="min-w-16"
    value={value}
  />
);
