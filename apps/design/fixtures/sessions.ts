import type {
  AuthSessionUser,
  PlatformRole,
  SessionChurch,
  SessionChurchSummary,
} from "@ekklesiaio/ui/api/auth-api/types";
import type { Permissions } from "@ekklesiaio/ui/lib/auth/permissions";
import type { NavFeatures } from "@ekklesiaio/ui/navigation";

import { churchNorte, oneChurchList, twoChurchesList } from "./churches";

export type SessionFixtureKey =
  | "elder"
  | "elderMultiChurch"
  | "smallGroupLeader"
  | "assimilationLeader"
  | "admin";

export interface SessionFixture {
  key: SessionFixtureKey;
  label: string;
  user: AuthSessionUser;
  church: SessionChurch;
  churches: SessionChurchSummary[];
  roles: string[];
  platformRole: PlatformRole;
  permissions: Permissions;
  features: NavFeatures;
  churchTimeZone: string;
  memberId: number | null;
}

const fullAppPermissions: Permissions = {
  members: ["all", "view", "search", "create", "update", "link", "setStatus"],
  smallGroups: [
    "all",
    "view",
    "create",
    "update",
    "close",
    "setLeader",
    "manageMembers",
  ],
  smallGroupReports: ["view", "create", "update", "delete", "viewObservations"],
  guests: [
    "all",
    "view",
    "search",
    "create",
    "update",
    "deactivate",
    "reactivate",
  ],
  ownProfile: ["update"],
  careLog: ["all", "view", "create"],
  care: ["all", "view", "create", "update"],
  prayerRequest: ["all", "view", "create", "update"],
  invitation: ["create", "cancel"],
  member: ["update", "delete"],
};

const smallGroupLeaderPermissions: Permissions = {
  members: ["view", "search", "update"],
  guests: ["view", "search", "create", "update", "reactivate"],
  ownProfile: ["update"],
  smallGroups: ["view", "update", "manageMembers"],
  smallGroupReports: ["view", "create", "update", "delete"],
  careLog: ["view", "create"],
  care: ["view", "create", "update"],
  prayerRequest: ["view", "create", "update"],
};

const assimilationLeaderPermissions: Permissions = {
  guests: [
    "all",
    "view",
    "search",
    "create",
    "update",
    "deactivate",
    "reactivate",
  ],
  ownProfile: ["update"],
};

const defaultFeatures: NavFeatures = {
  guestGroups: true,
  careLogSharing: true,
};

export const sessionFixtures: Record<SessionFixtureKey, SessionFixture> = {
  elder: {
    key: "elder",
    label: "Elder (1 church)",
    user: {
      id: "user-elder-1",
      email: "mateo.silva@ekklesiaio.com",
      name: "Mateo Silva",
      role: "user",
      emailVerified: true,
      createdAt: "2026-01-15T10:00:00Z",
    },
    church: churchNorte,
    churches: oneChurchList,
    roles: ["elder"],
    platformRole: "user",
    permissions: fullAppPermissions,
    features: defaultFeatures,
    churchTimeZone: "America/Mexico_City",
    memberId: 1,
  },
  elderMultiChurch: {
    key: "elderMultiChurch",
    label: "Elder (2 churches)",
    user: {
      id: "user-elder-2",
      email: "mateo.silva@ekklesiaio.com",
      name: "Mateo Silva",
      role: "user",
      emailVerified: true,
      createdAt: "2026-01-15T10:00:00Z",
    },
    church: churchNorte,
    churches: twoChurchesList,
    roles: ["elder"],
    platformRole: "user",
    permissions: fullAppPermissions,
    features: defaultFeatures,
    churchTimeZone: "America/Mexico_City",
    memberId: 1,
  },
  smallGroupLeader: {
    key: "smallGroupLeader",
    label: "Small Group Leader (1 church)",
    user: {
      id: "user-leader-1",
      email: "petra.morales@ekklesiaio.com",
      name: "Petra Morales",
      role: "user",
      emailVerified: true,
      createdAt: "2026-02-01T10:00:00Z",
    },
    church: churchNorte,
    churches: oneChurchList,
    roles: ["smallGroupLeader"],
    platformRole: "user",
    permissions: smallGroupLeaderPermissions,
    features: defaultFeatures,
    churchTimeZone: "America/Mexico_City",
    memberId: 2,
  },
  assimilationLeader: {
    key: "assimilationLeader",
    label: "Assimilation Leader (1 church)",
    user: {
      id: "user-assimilation-1",
      email: "elena.rojas@ekklesiaio.com",
      name: "Elena Rojas",
      role: "user",
      emailVerified: true,
      createdAt: "2026-02-10T10:00:00Z",
    },
    church: churchNorte,
    churches: oneChurchList,
    roles: ["assimilationLeader"],
    platformRole: "user",
    permissions: assimilationLeaderPermissions,
    features: defaultFeatures,
    churchTimeZone: "America/Mexico_City",
    memberId: 3,
  },
  admin: {
    key: "admin",
    label: "Admin (2 churches)",
    user: {
      id: "user-admin-1",
      email: "carlos.mendoza@ekklesiaio.com",
      name: "Carlos Mendoza",
      role: "platformAdmin",
      emailVerified: true,
      createdAt: "2026-01-01T10:00:00Z",
    },
    church: churchNorte,
    churches: twoChurchesList,
    roles: ["admin"],
    platformRole: "platformAdmin",
    permissions: {
      ...fullAppPermissions,
      adminAccounts: ["manage"],
    },
    features: defaultFeatures,
    churchTimeZone: "America/Mexico_City",
    memberId: 4,
  },
};
