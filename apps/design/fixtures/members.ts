import type { MemberDetail, MemberSummary } from "@/api/members-api/types";

export const activeMemberSummary: MemberSummary = {
  id: 1,
  name: "Ana Sofía García",
  email: "ana.garcia@ekklesiaio.com",
  phone: "+52 55 1234 5678",
  userId: "user-elder-1",
  status: "active",
  inactiveSince: null,
  inactiveReason: null,
};

export const unlinkedMemberSummary: MemberSummary = {
  id: 2,
  name: "Mateo Rivera",
  email: "mateo.rivera@ekklesiaio.com",
  phone: "+52 55 9876 5432",
  userId: null,
  status: "active",
  inactiveSince: null,
  inactiveReason: null,
};

export const inactiveMemberSummary: MemberSummary = {
  id: 3,
  name: "Luis Ramírez",
  email: null,
  phone: "+52 55 5555 0101",
  userId: null,
  status: "inactive",
  inactiveSince: "2026-10-15",
  inactiveReason: "moved_away",
};

export const activeMemberDetail: MemberDetail = {
  ...activeMemberSummary,
  address: "Av. Reforma 222, Col. Juárez, CDMX",
  birthDate: "1990-05-14",
  sex: "female",
  smallGroups: [
    {
      smallGroupId: 1,
      smallGroupName: "GP - #1",
      role: "leader",
      joinedAt: "2024-03-01",
    },
    {
      smallGroupId: 4,
      smallGroupName: "Mujeres de Fe",
      role: "member",
      joinedAt: "2025-01-12",
    },
  ],
  inactiveNote: null,
  pastSmallGroups: [],
};

export const inactiveMemberDetail: MemberDetail = {
  ...inactiveMemberSummary,
  address: null,
  birthDate: "1985-11-02",
  sex: "male",
  smallGroups: [],
  inactiveNote: "Moved to Guadalajara for work.",
  pastSmallGroups: [
    {
      smallGroupId: 2,
      smallGroupName: "GP - #2",
      role: "member",
      joinedAt: "2023-06-01",
      leftAt: "2026-10-15",
    },
  ],
};
