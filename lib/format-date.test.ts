import { describe, expect, it } from "vitest";

import {
  formatCalendarMonth,
  formatCalendarRowDate,
  formatCalendarShortDate,
  formatCalendarSpan,
  formatZonedDateTime,
  formatZonedDay,
} from "@/lib/format-date";

describe("format-date", () => {
  it("shows the year once for a range inside one year", () => {
    expect(formatCalendarSpan("2026-10-20", "2026-10-28", "en")).toBe(
      "Oct 20 – Oct 28, 2026",
    );
    expect(formatCalendarSpan("2026-07-29", "2026-10-28", "en")).toBe(
      "Jul 29 – Oct 28, 2026",
    );
    expect(formatCalendarSpan("2026-10-20", "2026-10-28", "es")).toBe(
      "20 oct – 28 oct, 2026",
    );
  });

  it("shows both years for a range across years", () => {
    expect(formatCalendarSpan("2025-12-20", "2026-01-10", "en")).toBe(
      "Dec 20, 2025 – Jan 10, 2026",
    );
  });

  it("drops 'de' in Spanish month headings", () => {
    expect(formatCalendarMonth("2026-10-01", "es")).toBe("octubre 2026");
    expect(formatCalendarMonth("2026-10-01", "en")).toBe("October 2026");
  });

  it("uses a comma in row dates for English only", () => {
    expect(formatCalendarRowDate("2026-10-27", "en")).toBe("Tue, Oct 27");
    expect(formatCalendarRowDate("2026-10-27", "es")).toBe("mar 27 oct");
  });

  it("formats a short calendar date in both languages", () => {
    expect(formatCalendarShortDate("2026-10-08", "en")).toBe("Oct 8");
    expect(formatCalendarShortDate("2026-10-08", "es")).toBe("8 oct");
  });

  it("takes the day in the given time zone", () => {
    const iso = "2026-10-08T02:30:00Z";

    expect(formatZonedDay(iso, "en", "UTC")).toBe("Oct 8");
    expect(formatZonedDay(iso, "en", "America/Costa_Rica")).toBe("Oct 7");
    expect(formatZonedDay(iso, "es", "UTC")).toBe("8 oct");
    expect(formatZonedDay(iso, "es", "America/Costa_Rica")).toBe("7 oct");
  });

  it("formats a moment with weekday and time in the given time zone", () => {
    const iso = "2026-10-08T02:30:00Z";
    const utc = formatZonedDateTime(iso, "en", "UTC");
    const local = formatZonedDateTime(iso, "en", "America/Costa_Rica");

    expect(utc).toMatch(/^Thu, Oct 8, 2:30\sAM$/);
    expect(local).toMatch(/^Wed, Oct 7, 8:30\sPM$/);
    expect(formatZonedDateTime(iso, "es", "America/Costa_Rica")).toMatch(
      /^mié,? 7 oct,? 20:30$/,
    );
  });

  it("returns an empty string for an empty or invalid moment", () => {
    expect(formatZonedDateTime("", "en", "UTC")).toBe("");
    expect(formatZonedDateTime("not a date", "es", "UTC")).toBe("");
    expect(formatZonedDay("", "es", "America/Costa_Rica")).toBe("");
    expect(formatZonedDay("2026-13-45T99:00:00Z", "en", "UTC")).toBe("");
  });
});
