import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { ConversationsBody } from "./_components/conversations-body";

import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import TabbedListSkeleton from "@/components/skeleton/tabbed-list-skeleton";
import { getPermissions } from "@/lib/auth/get-permissions";
import {
  canSeeConversationsInbox,
  getSmallGroupAccess,
} from "@/lib/auth/permissions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Conversations");

  return { title: t("title") };
}

export default async function ConversationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [permissions, t] = await Promise.all([
    getPermissions(),
    getTranslations("Conversations"),
  ]);

  // The nav item and this page use the same check: hidden means unreachable by URL too.
  if (!canSeeConversationsInbox(permissions)) notFound();

  const elder = getSmallGroupAccess(permissions) === "full";

  return (
    <>
      <StaffAppPageHeader
        description={elder ? t("subtitleElder") : t("subtitleLeader")}
        eyebrow={t("eyebrow")}
        title={t("title")}
      />
      <Suspense fallback={<TabbedListSkeleton />}>
        <ConversationsBody
          elder={elder}
          permissions={permissions}
          searchParams={searchParams}
        />
      </Suspense>
    </>
  );
}
