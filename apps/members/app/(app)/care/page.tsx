import type { Metadata } from "next";

import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  getPermissions,
  requirePermission,
} from "@ekklesiaio/ui/lib/auth/get-permissions";
import { can } from "@ekklesiaio/ui/lib/auth/permissions";

import { CareBody } from "./_components/care-body";
import { StartCareButton } from "./_components/start-care-button";

import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import TabbedListSkeleton from "@/components/skeleton/tabbed-list-skeleton";
import { getChurchTimeZone, getChurchToday } from "@/lib/church-time";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Care");

  return { title: t("title") };
}

/**
 * The Care page (care spec rule 39): *Needs attention*, *Open*, *Unread*, *For prayer* and
 * *Closed*, with *Calendar* as a sixth tab at `/care/calendar` (rule 55). The tab, *Mine*, *Urgent
 * only* and the group are in the URL (`?tab=&mine=1&urgent=1&group=`); counts and rows come from
 * the API already limited to the cares the viewer can open (rule 18). The header shows at once;
 * the tabs and rows (`CareBody`) stream in behind it.
 */
export default async function CarePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission({ care: ["view"] });

  const [permissions, t] = await Promise.all([
    getPermissions(),
    getTranslations("Care"),
  ]);
  const isElder = can(permissions, { care: ["all"] });

  return (
    <>
      <StaffAppPageHeader
        actions={
          can(permissions, { care: ["create"] }) && (
            <StartCareButton
              isElder={isElder}
              today={getChurchToday(await getChurchTimeZone())}
            />
          )
        }
        description={t(isElder ? "subElder" : "subLeader")}
        eyebrow={t("eyebrow")}
        title={t("title")}
      />
      <Suspense fallback={<TabbedListSkeleton />}>
        <CareBody permissions={permissions} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
