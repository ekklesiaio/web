import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";
import { requireStaffSession } from "@ekklesiaio/ui/api/auth-api/helpers/require-staff-session";
import { canManageLinks } from "@ekklesiaio/ui/lib/auth/permissions";
import { requirePermission } from "@ekklesiaio/ui/lib/auth/get-permissions";

import { MemberForm } from "../_components/member-form";

import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import { membersBreadcrumb } from "@/config/breadcrumbs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MemberFormPage");

  return { title: t("newTitle") };
}

export default async function NewMemberPage() {
  await requirePermission({ members: ["create"] });

  const [t, tLink, { permissions }] = await Promise.all([
    getTranslations("MemberFormPage"),
    getTranslations("AddMemberLink"),
    requireStaffSession(),
  ]);

  return (
    <>
      <StaffAppPageHeader
        breadcrumbs={[
          membersBreadcrumb,
          { label: tLink("label"), href: "/members/new" },
        ]}
        description={t("newDescription")}
        title={t("newTitle")}
      />
      <MemberForm
        canInvite={canManageLinks(permissions)}
        cancelHref="/members"
      />
    </>
  );
}
