import type {
  DraftItem,
  FiledReportItem,
  NotFiledItem,
} from "@/api/small-groups-api/types";

export const filedReportFixture: FiledReportItem = {
  kind: "report",
  id: 14,
  smallGroup: {
    id: 1,
    name: "GP - #1",
    audience: "members",
    closedAt: null,
  },
  meetingDate: "2026-12-08",
  submittedBy: { memberId: 1, name: "Ana Sofía García" },
  submittedAt: "2026-12-09T14:20:00-06:00",
  held: true,
  notHeldReason: null,
  noMeetingWeekId: null,
  rosterCount: 12,
  attendedGroupCount: 10,
  attendedChurchCount: 11,
};

export const draftReportFixture: DraftItem = {
  kind: "draft",
  id: 15,
  smallGroup: {
    id: 1,
    name: "GP - #1",
    audience: "members",
    closedAt: null,
  },
  meetingDate: "2026-12-15",
  startedBy: { memberId: 1, name: "Ana Sofía García" },
  answeredCount: 6,
  rosterCount: 12,
  lastSavedAt: "2026-12-15T09:30:00-06:00",
};

export const notFiledReportFixture: NotFiledItem = {
  kind: "notFiled",
  smallGroup: {
    id: 4,
    name: "Mujeres de Fe",
    audience: "members",
    closedAt: null,
  },
  meetingDate: "2026-12-11",
  hasDraft: false,
  draftStartedBy: null,
};
