import type { Metadata } from "next";

import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import {
  getPermissions,
  requirePermission,
} from "@ekklesiaio/ui/lib/auth/get-permissions";
import { can } from "@ekklesiaio/ui/lib/auth/permissions";
import { getChurchContext } from "@ekklesiaio/ui/lib/workspace";

import { InviteSomeone } from "./_components/invite-someone";
import { UsersBody } from "./_components/users-body";

import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import TableSkeleton from "@/components/skeleton/table-skeleton";
import { usersBreadcrumb } from "@/config/breadcrumbs";

// The church's people (multi-tenancy rule 13): needs `member: update`; the invitations need
// `invitation: create`, otherwise that section and the invite button are left out.
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Nav");

  return { title: t("users") };
}

export default async function UsersPage() {
  await requirePermission({ member: ["update"] });

  const [permissions, { church }, t, tNav] = await Promise.all([
    getPermissions(),
    getChurchContext(),
    getTranslations("ChurchUsers"),
    getTranslations("Nav"),
  ]);
  const canInvite = can(permissions, { invitation: ["create"] });

  return (
    <>
      <StaffAppPageHeader
        actions={canInvite ? <InviteSomeone churchName={church.name} /> : null}
        breadcrumbs={[usersBreadcrumb]}
        description={t("description", { church: church.name })}
        title={tNav("users")}
      />
      <Suspense fallback={<TableSkeleton columns={4} rows={6} />}>
        <UsersBody canInvite={canInvite} />
      </Suspense>
    </>
  );
}
