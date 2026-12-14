import type {
  PrayerListParams,
  PrayerRequestList,
  PrayerTab,
} from "@/api/prayer-requests-api/types";
import type { Permissions } from "@ekklesiaio/ui/lib/auth/permissions";
import type { Locale } from "@ekklesiaio/ui/lib/locale-shared";

import { getLocale, getTranslations } from "next-intl/server";
import { ApiError } from "@ekklesiaio/ui/api/api-client";
import { EmptyState } from "@ekklesiaio/ui/components/empty-state";
import { PrayerIcon } from "@ekklesiaio/ui/components/icons";
import { can } from "@ekklesiaio/ui/lib/auth/permissions";
import { formatCalendarSpan } from "@ekklesiaio/ui/lib/format-date";

import { PrayerFilters } from "./prayer-filters";
import { PrayerList } from "./prayer-list";
import { PrayerTabs } from "./prayer-tabs";

import { getMe } from "@/api/members-api/client";
import {
  getPrayerCounts,
  listPrayerRequests,
} from "@/api/prayer-requests-api/client";
import { getCareGroupOptions } from "@/lib/care-groups";
import { getChurchTimeZone, getChurchToday } from "@/lib/church-time";
import { settle } from "@/lib/settle";
import { parseTimelineQuery } from "@/lib/timeline-range";

const TABS: readonly PrayerTab[] = [
  "praying",
  "answered",
  "needsUpdate",
  "all",
];

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * The Prayer page's tabs, filters and list: everything that waits for the API. The page renders
 * its header first and puts this inside a Suspense boundary.
 */
export async function PrayerBody({
  permissions,
  searchParams,
}: {
  permissions: Permissions;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [search, me, locale, t] = await Promise.all([
    searchParams,
    getMe(),
    getLocale() as Promise<Locale>,
    getTranslations("Prayer"),
  ]);
  const tab = TABS.find((key) => key === one(search.tab)) ?? "praying";
  const isElder = can(permissions, { prayerRequest: ["all"] });
  const mine = one(search.mine) === "1";
  const q = (one(search.q) ?? "").trim().slice(0, 200);
  const today = getChurchToday(await getChurchTimeZone());
  const { range } = parseTimelineQuery(search, today);
  // A group that is unknown or out of reach is ignored, so a stale link never errors.
  const groups = await getCareGroupOptions(isElder, me.leads).catch(() => null);
  const requested = one(search.group);
  const groupId = Number(requested);
  const knownGroupId =
    Number.isInteger(groupId) &&
    groupId > 0 &&
    (groups?.some((group) => group.id === groupId) ?? true)
      ? groupId
      : null;
  const noGroup = requested === "none";
  const filters = {
    ...(knownGroupId !== null && { groupId: knownGroupId }),
    ...(noGroup && { noGroup: true }),
    ...(mine && { mine: true }),
    ...(q && { q }),
  };
  const params: Omit<PrayerListParams, "cursor"> = {
    tab,
    ...filters,
    ...(tab === "answered" && { from: range.from, to: range.to }),
  };
  const everyGroup = { ...params };

  delete everyGroup.groupId;
  const [counts, { list, shown }] = await Promise.all([
    settle(getPrayerCounts(filters)),
    listPrayerRequests(params)
      .then((list) => ({ list, shown: params }))
      .catch(
        (
          error: unknown,
        ): Promise<{
          list: PrayerRequestList;
          shown: Omit<PrayerListParams, "cursor">;
        }> =>
          // A group the API refuses (404) falls back to every group, keeping the other filters,
          // and *Show more* and *Copy all* then ask for what's shown.
          error instanceof ApiError && error.status === 404 && knownGroupId
            ? listPrayerRequests(everyGroup).then((list) => ({
                list,
                shown: everyGroup,
              }))
            : Promise.reject(error),
      ),
  ]);
  const answeredTab = tab === "answered";

  return (
    <div className="flex flex-col gap-4">
      <PrayerTabs active={tab} counts={counts.ok ? counts.value : null} />
      <PrayerFilters
        groupValue={
          noGroup
            ? "none"
            : shown.groupId !== undefined
              ? String(shown.groupId)
              : "all"
        }
        groups={groups}
        isElder={isElder}
        mine={mine}
        q={q}
        range={range}
        showRange={answeredTab}
        today={today}
      />
      {!(list.items.length === 0) && (
        <p className="text-[13.5px] text-muted">{t(`hints.${tab}`)}</p>
      )}
      {list.items.length === 0 ? (
        <EmptyState
          icon={PrayerIcon}
          title={answeredTab ? t("empty.answeredTitle") : t("empty.title")}
        >
          {answeredTab ? t("empty.answeredBody") : t("empty.body")}
        </EmptyState>
      ) : (
        <PrayerList
          initialCursor={list.nextCursor}
          initialItems={list.items}
          params={shown}
          rangeKind={range.kind}
          rangeLabel={
            answeredTab ? formatCalendarSpan(range.from, range.to, locale) : ""
          }
        />
      )}
      <p className="text-[13px] text-muted">
        {t(isElder ? "foot.elder" : "foot.leader")}
      </p>
    </div>
  );
}
