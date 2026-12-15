import type { GuestListItem } from "@/api/guests-api/types";

export const activeGuestItem: GuestListItem = {
  id: 101,
  name: "Lucía Fernández",
  phone: "+52 55 2233 4455",
  firstVisitDate: "2026-11-03",
  status: "active",
  inactiveSince: null,
  inactiveReason: null,
  currentGroup: {
    id: 10,
    name: "Bienvenida Norte",
    joinedAt: "2026-11-10",
  },
  lastGroup: null,
  lastAttendedDate: "2026-12-08",
  missedStreak: 0,
};

export const inactiveGuestItem: GuestListItem = {
  id: 102,
  name: "Diego Torres",
  phone: "+52 55 6677 8899",
  firstVisitDate: "2026-08-18",
  status: "inactive",
  inactiveSince: "2026-11-20",
  inactiveReason: "joined_another_church",
  currentGroup: null,
  lastGroup: {
    id: 10,
    name: "Bienvenida Norte",
    leftAt: "2026-11-20",
    leftReason: "guest_inactive",
  },
  lastAttendedDate: "2026-10-27",
  missedStreak: null,
};
