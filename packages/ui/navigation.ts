import type { ComponentType, SVGProps } from "react";
import type { Messages } from "next-intl";
import type {
  SessionChurchSummary,
  SessionMinistry,
} from "./api/auth-api/types";
import type { PermissionCheck, Permissions } from "./lib/auth/permissions";

import { can, canSeeConversationsInbox } from "./lib/auth/permissions";

/** Feature flags returned by `GET /me` that affect navigation visibility. */
export type NavFeatures = {
  guestGroups: boolean;
  careLogSharing: boolean;
};

/** A Heroicons (or otherwise compatible) SVG icon component. */
export type HeroIcon = ComponentType<SVGProps<SVGSVGElement>>;

/** Icon keys resolved by the sidebar's icon registry (`components/sidebar.tsx`). */
export type NavIconName =
  | "dashboard"
  | "members"
  | "guests"
  | "groups"
  | "conversations"
  | "care"
  | "careCalendar"
  | "prayer"
  | "access";

/** A key of the `Nav` namespace (messages/en.json). The sidebar and the
 *  breadcrumbs translate it, so config holds no display text. */
export type NavLabelKey = keyof Messages["Nav"];

export type NavChildItem = {
  labelKey: NavLabelKey;
  href: string;
  /** Permissions needed to see this link; omit to show it to everyone. */
  requires?: PermissionCheck;
};

export type NavItem = {
  labelKey: NavLabelKey;
  /** Either a registry key (`components/sidebar.tsx`) or an icon component directly. */
  icon: NavIconName | HeroIcon;
  /** Leaf link. Omit when the item only groups `items`. */
  href?: string;
  /** Permissions needed to see this item; omit to show it to everyone. It must match the check
   *  the page itself makes (`notFound()`), so a hidden page is also unreachable by URL. */
  requires?: PermissionCheck;
  /** Shown only when this church setting is on (`/me` features). */
  feature?: keyof NavFeatures;
  /** A nav item whose visibility is a helper rather than a plain permission check, and which
   *  carries the sidebar's needs-my-reply badge. */
  conversations?: true;
  /** The item that carries the Care badge (`GET /care-cases/counts` → `badge`). */
  care?: true;
  /** Hides the item from anyone who has all of these, for the leaf that stands in for a group. */
  unless?: PermissionCheck;
  /** Nested links — renders the item as a collapsible group, hidden when none is visible. */
  items?: NavChildItem[];
};

/** A ministry as auth-server sends it in the session. `logoUrl` is shown in a 32px circle; without
 *  one the tile shows `initial`. */
export type Ministry = SessionMinistry;

/** A church the user may switch to, with its ministry. */
export type Church = SessionChurchSummary;

/** What the shell shows: the ministry, the church this session works in, and the
 *  churches the user may switch to (always includes `church`). Read from the
 *  session by `getChurchContext()` (`lib/workspace.ts`). */
export type ChurchContext = {
  ministry: Ministry;
  church: Church;
  churches: Church[];
};

export const navItems: NavItem[] = [
  {
    labelKey: "dashboard",
    icon: "dashboard",
    items: [
      {
        labelKey: "dashboardForYou",
        href: "/",
        requires: { smallGroups: ["all"] },
      },
      {
        labelKey: "dashboardReportStatus",
        href: "/dashboard/reports",
        requires: { smallGroups: ["all"] },
      },
      {
        labelKey: "dashboardPeople",
        href: "/dashboard/people",
        requires: { smallGroups: ["all"] },
      },
      {
        labelKey: "dashboardLeaders",
        href: "/dashboard/leaders",
        requires: { smallGroups: ["all"] },
      },
      {
        labelKey: "dashboardPrayer",
        href: "/dashboard/prayer",
        requires: { smallGroups: ["all"] },
      },
      {
        labelKey: "dashboardAccess",
        href: "/dashboard/staff",
        requires: { smallGroups: ["all"] },
      },
    ],
  },
  {
    labelKey: "dashboard",
    icon: "dashboard",
    unless: { smallGroups: ["all"] },
    items: [
      {
        labelKey: "dashboardMyGroups",
        href: "/",
        requires: { smallGroups: ["view"] },
      },
      {
        labelKey: "dashboardPeople",
        href: "/dashboard/people",
        requires: { smallGroups: ["view"] },
      },
      {
        labelKey: "dashboardPrayer",
        href: "/dashboard/prayer",
        requires: { smallGroups: ["view"] },
      },
      {
        labelKey: "dashboardActivity",
        href: "/dashboard/activity",
        requires: { smallGroups: ["view"] },
      },
    ],
  },
  {
    labelKey: "dashboard",
    icon: "dashboard",
    href: "/",
    unless: { smallGroups: ["view"] },
  },
  {
    labelKey: "conversations",
    icon: "conversations",
    href: "/conversations",
    conversations: true,
  },
  {
    labelKey: "care",
    icon: "care",
    href: "/care",
    requires: { care: ["view"] },
    care: true,
  },
  {
    labelKey: "careCalendar",
    icon: "careCalendar",
    href: "/care/calendar",
    requires: { careLog: ["view"] },
  },
  {
    labelKey: "prayer",
    icon: "prayer",
    href: "/prayer",
    requires: { prayerRequest: ["view"] },
  },
  {
    labelKey: "members",
    icon: "members",
    href: "/members",
    requires: { members: ["view", "all"] },
  },
  {
    labelKey: "guests",
    icon: "guests",
    href: "/guests",
    requires: { guests: ["view", "all"] },
    feature: "guestGroups",
  },
  {
    labelKey: "groups",
    icon: "groups",
    items: [
      {
        labelKey: "groupsList",
        href: "/groups",
        requires: { smallGroups: ["view"] },
      },
      {
        labelKey: "groupsReports",
        href: "/groups/reports",
        requires: { smallGroups: ["view"] },
      },
    ],
  },
  {
    labelKey: "access",
    icon: "access",
    items: [
      {
        labelKey: "users",
        href: "/users",
        requires: { member: ["update"] },
      },
    ],
  },
];

/**
 * The nav the caller sees: items for features that are on, items and links whose `requires` pass and whose `unless` doesn't, and
 * groups left with no link dropped. The pages make the same checks (`notFound()`).
 */
export function getVisibleNavItems(
  permissions: Permissions,
  features: NavFeatures,
  items: NavItem[] = navItems,
): NavItem[] {
  const visible = (entry: {
    requires?: PermissionCheck;
    unless?: PermissionCheck;
    conversations?: true;
    feature?: keyof NavFeatures;
  }) =>
    (!entry.feature || features[entry.feature]) &&
    (!entry.conversations || canSeeConversationsInbox(permissions)) &&
    (!entry.requires || can(permissions, entry.requires)) &&
    (!entry.unless || !can(permissions, entry.unless));

  return items.flatMap((item: NavItem) => {
    if (!visible(item)) return [];
    if (!item.items) return [item];

    const visibleChildren = item.items.filter(visible);

    return visibleChildren.length > 0
      ? [{ ...item, items: visibleChildren }]
      : [];
  });
}
