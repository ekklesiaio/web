import type { Metadata } from "next";

import { buttonVariants } from "@heroui/react";
import { PlusIcon } from "@heroicons/react/24/outline";
import NextLink from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getPermissions } from "@ekklesiaio/ui/lib/auth/get-permissions";
import { can } from "@ekklesiaio/ui/lib/auth/permissions";

import { PrayerBody } from "./_components/prayer-body";

import { StaffAppPageHeader } from "@/components/staff-app-page-header";
import TabbedListSkeleton from "@/components/skeleton/tabbed-list-skeleton";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Prayer");

  return { title: t("title") };
}

/**
 * The Prayer page (prayer requests rules 22–26): four tabs with counts, filters and a row per
 * request the viewer can see. Tab, group (`group=<id>` or `none`), `mine=1`, `q`, and the
 * *Answered* range (`range`, `from`, `to`) are in the URL. Without `prayerRequest: view` the visitor
 * is sent home. The header shows at once; the tabs and list (`PrayerBody`) stream in behind it.
 */
export default async function PrayerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const permissions = await getPermissions();

  if (!can(permissions, { prayerRequest: ["view"] })) redirect("/");

  const t = await getTranslations("Prayer");
  const canCreate = can(permissions, { prayerRequest: ["create"] });
  const addLink = (className: string, label?: string) => (
    <NextLink aria-label={t("add")} className={className} href="/prayer/new">
      <PlusIcon aria-hidden="true" className="size-5" strokeWidth={2} />
      {label}
    </NextLink>
  );

  return (
    <>
      <StaffAppPageHeader
        actions={
          canCreate &&
          addLink(
            buttonVariants({
              className: "hidden gap-2 font-semibold md:inline-flex",
            }),
            t("add"),
          )
        }
        description={t("sub")}
        eyebrow={t("eyebrow")}
        title={t("title")}
      />
      <Suspense fallback={<TabbedListSkeleton />}>
        <PrayerBody permissions={permissions} searchParams={searchParams} />
      </Suspense>
      {canCreate &&
        addLink(
          "fixed bottom-5 right-4 z-30 inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[var(--shadow-float)] md:hidden",
        )}
    </>
  );
}
