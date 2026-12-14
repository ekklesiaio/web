import type { CareCaseRow, CareListTab } from "@/api/care-cases-api/types";
import type { Permissions } from "@ekklesiaio/ui/lib/auth/permissions";

import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { getTranslations } from "next-intl/server";
import { ApiError } from "@ekklesiaio/ui/api/api-client";
import { EmptyState } from "@ekklesiaio/ui/components/empty-state";
import { can } from "@ekklesiaio/ui/lib/auth/permissions";

import { CareFilters } from "./care-filters";
import { CareRows } from "./care-rows";
import { PrayerList } from "./prayer-list";

import {
  getCareCounts,
  listCarePrayerSummaries,
  listCares,
} from "@/api/care-cases-api/client";
import { getMe } from "@/api/members-api/client";
import { CareTabs, type CareTabKey } from "@/components/care/care-tabs";
import { getCareGroupOptions } from "@/lib/care-groups";
import { settle } from "@/lib/settle";

const TABS: readonly CareTabKey[] = [
  "attention",
  "open",
  "unread",
  "prayer",
  "closed",
];

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** At most this many rows; the board has no pager and a church has a few dozen cares. */
const PAGE_SIZE = 100;

/**
 * The Care page's tabs, filters and rows: everything that waits for the API. The page renders its
 * header first and puts this inside a Suspense boundary.
 */
export async function CareBody({
  permissions,
  searchParams,
}: {
  permissions: Permissions;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [search, me, t] = await Promise.all([
    searchParams,
    getMe(),
    getTranslations("Care"),
  ]);
  const requested = one(search.tab);
  const tab: CareTabKey = TABS.find((key) => key === requested) ?? "attention";
  const mine = one(search.mine) === "1";
  const urgent = one(search.urgent) === "1";
  const isElder = can(permissions, { care: ["all"] });
  // A failed groups read hides the filter instead of the page.
  const groups = await getCareGroupOptions(isElder, me.leads).catch(() => null);
  const requestedGroup = Number(one(search.group));
  // A group in the URL that is unknown or out of reach is ignored, so a stale link never errors
  // (an empty `?group=` reads as 0, which is no group).
  const knownGroup =
    Number.isInteger(requestedGroup) &&
    requestedGroup > 0 &&
    (groups?.some((group) => group.id === requestedGroup) ?? true)
      ? requestedGroup
      : null;
  const prayer = tab === "prayer";
  const params = {
    tab: (prayer ? "open" : tab) as CareListTab,
    mine,
    urgent,
    pageSize: PAGE_SIZE,
  };
  const [counts, list, summaries] = await Promise.all([
    settle(getCareCounts()),
    prayer
      ? Promise.resolve(null)
      : listCares({ ...params, groupId: knownGroup ?? undefined }).catch(
          (error: unknown) =>
            // A group the API refuses (404) falls back to every group.
            error instanceof ApiError && error.status === 404 && knownGroup
              ? listCares(params)
              : Promise.reject(error),
        ),
    prayer ? listCarePrayerSummaries() : Promise.resolve(null),
  ]);
  const rows: CareCaseRow[] = list?.items ?? [];
  const empty = prayer ? (summaries?.length ?? 0) === 0 : rows.length === 0;
  const hint =
    tab === "attention"
      ? t(isElder ? "hints.attentionElder" : "hints.attentionLeader")
      : tab === "unread"
        ? t("hints.unread")
        : prayer
          ? t("hints.prayer")
          : null;

  return (
    <div className="flex flex-col gap-4">
      <CareTabs
        showCare
        active={tab}
        counts={counts.ok ? counts.value : null}
        showCalendar={can(permissions, { careLog: ["view"] })}
      />
      {!prayer && (
        <CareFilters
          groupId={knownGroup}
          groups={groups}
          isElder={isElder}
          mine={mine}
          urgent={urgent}
        />
      )}
      {hint && !empty && <p className="text-[13.5px] text-muted">{hint}</p>}
      {empty ? (
        <EmptyState
          icon={CheckCircleIcon}
          title={
            tab === "attention" ? t("empty.attentionTitle") : t("empty.title")
          }
        >
          {tab === "attention" ? t("empty.attentionBody") : t("empty.body")}
        </EmptyState>
      ) : prayer ? (
        <PrayerList rows={summaries ?? []} />
      ) : (
        <>
          <CareRows
            canTake={can(permissions, { care: ["update"] })}
            rows={rows}
            viewerMemberId={me.member?.id ?? null}
          />
          <p className="text-[13px] text-muted">
            {t(isElder ? "foot.elder" : "foot.leader")}
          </p>
        </>
      )}
    </div>
  );
}
