import type { Messages } from "next-intl";

/**
 * Shared client-side message namespaces owned by `@ekklesiaio/ui`.
 * Apps spread this into their own `CLIENT_NAMESPACES` list.
 */
export const UI_CLIENT_NAMESPACES = [
  "AccountMenu",
  "AuthErrors",
  "ChurchContext",
  "ConfirmDialog",
  "DataTable",
  "ErrorState",
  "GuestInactiveReason",
  "GuestStatus",
  "MemberStatus",
  "Nav",
  "Notifications",
  "Roles",
  "Sidebar",
  "ThemeOptions",
  "Topbar",
] as const satisfies readonly (keyof Messages)[];
