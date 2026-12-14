import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";
import { requirePermission } from "@ekklesiaio/ui/lib/auth/get-permissions";

import { GroupForm } from "../_components/group-form";

import { getFeatures } from "@/api/members-api/client";
import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import { groupsBreadcrumb } from "@/config/breadcrumbs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("GroupFormPage");

  return { title: t("newTitle") };
}

export default async function NewGroupPage() {
  await requirePermission({ smallGroups: ["create"] });

  const [t, tLink, { guestGroups }] = await Promise.all([
    getTranslations("GroupFormPage"),
    getTranslations("NewGroupLink"),
    // A failed read means guest groups are off, so a members group can still be created.
    getFeatures().catch(() => ({ guestGroups: false })),
  ]);

  return (
    <>
      <StaffAppPageHeader
        breadcrumbs={[
          groupsBreadcrumb,
          { label: tLink("label"), href: "/groups/new" },
        ]}
        description={t("newDescription")}
        title={t("newTitle")}
      />
      <GroupForm askAudience={guestGroups} cancelHref="/groups" />
    </>
  );
}
