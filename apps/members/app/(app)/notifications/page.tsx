import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { NotificationsBody } from "./_components/notifications-body";

import { getUnreadCount } from "@/api/notifications-api/client";
import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import TabbedListSkeleton from "@/components/skeleton/tabbed-list-skeleton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Notifications");

  return { title: t("title") };
}

// For everyone signed in: the entries are the caller's own. While in-app notifications are off at
// the server there is no bell and no page. A failed read goes to the shell's error state.
export default async function NotificationsPage() {
  const [t, count] = await Promise.all([
    getTranslations("Notifications"),
    getUnreadCount(),
  ]);

  if (!count.enabled) notFound();

  return (
    <>
      <StaffAppPageHeader description={t("subtitle")} title={t("title")} />
      <Suspense fallback={<TabbedListSkeleton rows={5} tabs={false} />}>
        <NotificationsBody unread={count.unread} />
      </Suspense>
    </>
  );
}
