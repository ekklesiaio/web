import type {
  SmallGroupDetail,
  SmallGroupSummary,
} from "@/api/small-groups-api/types";

export const activeSmallGroupSummary: SmallGroupSummary = {
  id: 1,
  name: "GP - #1",
  audience: "members",
  meetingAddress: "Calle Roble 45, Col. Del Valle",
  meetingDay: 3,
  closedAt: null,
  activeMemberCount: 12,
  activeGuestCount: 2,
  leaderMemberId: 1,
  leaderName: "Ana Sofía García",
};

export const guestSmallGroupSummary: SmallGroupSummary = {
  id: 10,
  name: "Bienvenida Norte",
  audience: "guests",
  meetingAddress: "Salón 2, Campus Norte",
  meetingDay: 7,
  closedAt: null,
  activeMemberCount: 2,
  activeGuestCount: 8,
  leaderMemberId: 2,
  leaderName: "Mateo Rivera",
};

export const closedSmallGroupSummary: SmallGroupSummary = {
  id: 9,
  name: "GP - #9 (2025)",
  audience: "members",
  meetingAddress: null,
  meetingDay: 4,
  closedAt: "2025-12-15",
  activeMemberCount: 0,
  activeGuestCount: 0,
  leaderMemberId: null,
  leaderName: null,
};

export const smallGroupDetailFixture: SmallGroupDetail = {
  id: 1,
  name: "GP - #1",
  audience: "members",
  meetingAddress: "Calle Roble 45, Col. Del Valle",
  meetingDay: 3,
  closedAt: null,
  memberCount: 2,
  guestCount: 1,
  members: [
    {
      person: { type: "member", id: 1, name: "Ana Sofía García" },
      role: "leader",
      joinedAt: "2024-03-01",
    },
    {
      person: { type: "member", id: 2, name: "Mateo Rivera" },
      role: "co_leader",
      joinedAt: "2024-06-15",
    },
    {
      person: { type: "guest", id: 101, name: "Lucía Fernández" },
      role: "member",
      joinedAt: "2026-11-10",
      missedStreak: 0,
      lastAttendedDate: "2026-12-08",
    },
  ],
  draftCount: 0,
};
