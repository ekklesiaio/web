import type { ConversationInboxTab } from "@/api/conversations-api/types";
import type { Permissions } from "@ekklesiaio/ui/lib/auth/permissions";

import { can } from "@ekklesiaio/ui/lib/auth/permissions";

import { ConversationsBrowser } from "./conversations-browser";

import { listConversations } from "@/api/conversations-api/client";
import { listSmallGroups } from "@/api/small-groups-api/client";
import { getChurchTimeZone } from "@/lib/church-time";
import { parseResolvedPeriod, resolvedSinceFor } from "@/lib/resolved-period";

const PAGE_SIZE = 25;
const TABS: readonly ConversationInboxTab[] = [
  "reply",
  "unread",
  "open",
  "resolved",
];

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * The inbox's tabs, filters and rows: everything that waits for the API. The page renders its
 * header first and puts this inside a Suspense boundary.
 */
export async function ConversationsBody({
  elder,
  permissions,
  searchParams,
}: {
  elder: boolean;
  permissions: Permissions;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requestedTab = first(params.tab);
  const tab = TABS.find((candidate) => candidate === requestedTab) ?? "reply";
  const requestedGroup = Number(first(params.group));
  const groups = can(permissions, { smallGroups: ["view"] })
    ? await listSmallGroups()
    : [];
  // A group that isn't in the list (a stale link) is no filter, so the select never goes blank.
  const groupId = groups.some(({ id }) => id === requestedGroup)
    ? requestedGroup
    : null;
  // Rule 15 (Part 1d): only the Resolved tab has a period. The instant is computed once here and
  // reused by "Show more", so the pages of one view never shift.
  const period =
    tab === "resolved" ? parseResolvedPeriod(first(params.period)) : null;
  const timeZone = await getChurchTimeZone();
  const resolvedSince =
    period === null ? null : resolvedSinceFor(period, timeZone);
  const data = await listConversations({
    tab,
    ...(groupId !== null && { smallGroupId: groupId }),
    ...(resolvedSince !== null && { resolvedSince }),
    limit: PAGE_SIZE,
  });

  return (
    <ConversationsBrowser
      data={data}
      elder={elder}
      groupId={groupId}
      groups={groups.map(({ id, name, closedAt }) => ({
        id,
        name,
        closed: closedAt !== null,
      }))}
      period={period}
      resolvedSince={resolvedSince}
      tab={tab}
      timeZone={timeZone}
    />
  );
}
