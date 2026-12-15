import type { Messages } from "next-intl";

import { UI_CLIENT_NAMESPACES } from "@ekklesiaio/ui/i18n/client-namespaces";

/**
 * The only message namespaces sent to the browser. Server Components
 * translate on the server and ship plain text, so their namespaces never
 * belong here. Add a namespace only when a "use client" component calls
 * useTranslations() with it, and prefer passing translated strings down as
 * props when a client leaf needs just a label or two.
 *
 * This list is what the client pays for, so keep it reviewable.
 */
export const CLIENT_NAMESPACES = [
  ...UI_CLIENT_NAMESPACES,
  "AcceptInvite",
  "AccountStatus",
  "AddGuestDialog",
  "Care",
  "CareCalendar",
  "CareLog",
  "ChurchRoles",
  "ChurchUsers",
  "Conversations",
  "ForgotPasswordForm",
  "GroupClose",
  "GroupForm",
  "GroupGuestsCard",
  "GroupMembers",
  "GroupMembersCard",
  "GroupsBrowser",
  "GuestForm",
  "GuestRowMenu",
  "GuestStatusCard",
  "GuestStatusToast",
  "GuestsBrowser",
  "GuestsBadge",
  "MemberAccountActions",
  "MemberForm",
  "MembersBrowser",
  "ReactivateGuestDialog",
  "ReactivateMemberDialog",
  "MemberStatusCard",
  "LeaderBlockDialog",
  "DeactivateGuestDialog",
  "DeactivateMemberDialog",
  "NeedsRolePage",
  "NoMeetingDialog",
  "NotificationSettings",
  "NoMeetingWeek",
  "PasswordField",
  "PeopleToCheckOn",
  "Prayer",
  "RemoveGuestDialog",
  "ReportForm",
  "ReportItems",
  "ReportsList",
  "ReportTimeline",
  "ResendVerificationButton",
  "ResetPasswordForm",
  "SignInForm",
  "SmallGroupRole",
  "SignUpForm",
  "SimilarGuests",
  "UserAccountActions",
  "UserMemberActions",
  "UserStatus",
  "VerifyEmailButton",
  "Weekdays",
] as const satisfies readonly (keyof Messages)[];

export type ClientMessages = Pick<Messages, (typeof CLIENT_NAMESPACES)[number]>;

export function pickClientMessages(messages: Messages): ClientMessages {
  return Object.fromEntries(
    CLIENT_NAMESPACES.map((namespace) => [namespace, messages[namespace]]),
  ) as ClientMessages;
}
