"use client";

import { FC } from "react";

import { formatLocalDateTime } from "../lib/format-date";

import { LocalFormattedDate } from "./local-formatted-date";

export interface LocalDateTimeProps {
  value: string;
}

export const LocalDateTime: FC<LocalDateTimeProps> = ({ value }) => (
  <LocalFormattedDate
    format={formatLocalDateTime}
    minWidthClass="min-w-40"
    value={value}
  />
);
