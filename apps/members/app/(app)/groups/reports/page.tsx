import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { SavedToast } from "@ekklesiaio/ui/components/saved-toast";
import { getPermissions } from "@ekklesiaio/ui/lib/auth/get-permissions";
import { reportAccess } from "@ekklesiaio/ui/lib/auth/permissions";

import { NewReportLink } from "./_components/new-report-link";
import ReportsList from "./_components/reports-list";
import ReportsListSkeleton from "./_components/reports-list-skeleton";
import { parseReportFilters } from "./_lib/report-filters";

import { getMe } from "@/api/members-api/client";
import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import {
  groupsBreadcrumb,
  groupsReportsBreadcrumb,
} from "@/config/breadcrumbs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Nav");

  return { title: t("groupsReports") };
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [params, me, permissions, t] = await Promise.all([
    searchParams,
    getMe(),
    getPermissions(),
    getTranslations("ReportsPage"),
  ]);
  const { access, canSubmit } = reportAccess(permissions, me);

  // No access to groups: the shared 404 instead of a 403 from the API.
  if (access === "none") notFound();

  const scoped = access === "scoped";
  const filters = parseReportFilters(params);
  const tList = await getTranslations("ReportsList");
  const tNoMeeting = await getTranslations("NoMeetingDialog");

  return (
    <>
      <StaffAppPageHeader
        // Hide what a role can't use; only a full role with no member sees it disabled (rule 5).
        actions={
          scoped && !canSubmit ? undefined : (
            <NewReportLink canSubmit={canSubmit} />
          )
        }
        breadcrumbs={[groupsBreadcrumb, groupsReportsBreadcrumb]}
        description={scoped ? t("myDescription") : t("description")}
        title={scoped ? t("myTitle") : t("title")}
      />
      {params.saved === "deleted" && <SavedToast message={tList("deleted")} />}
      {params.saved === "discarded" && (
        <SavedToast message={tList("draftDiscarded")} />
      )}
      {params.saved === "marked" && (
        <SavedToast message={tNoMeeting("markedToast")} />
      )}
      <section className="flex flex-col gap-4">
        {/* Filter changes run in a transition (see ReportsBrowser), so the skeleton is first load only. */}
        <Suspense fallback={<ReportsListSkeleton />}>
          <ReportsList
            canSubmit={canSubmit}
            filters={filters}
            scoped={scoped}
          />
        </Suspense>
      </section>
    </>
  );
}
