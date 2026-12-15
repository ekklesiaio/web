import { BuildingOfficeIcon } from "@heroicons/react/24/outline";
import { getTranslations } from "next-intl/server";

import { EmptyState } from "./empty-state";

export type ChurchBlock = "noActiveChurch" | "churchNotSetUp";

export function ChurchBlockedView({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-xl items-center">
      <EmptyState
        as="h1"
        className="w-full"
        icon={BuildingOfficeIcon}
        title={title}
      >
        {body}
      </EmptyState>
    </div>
  );
}

/**
 * Shown in the shell, in place of the page, when members-api won't serve the current
 * church: it has no settings yet (409) or the token carries no church (403). The switcher stays in
 * the sidebar, so the user can go to another church.
 */
export async function ChurchBlocked({ reason }: { reason: ChurchBlock }) {
  const t = await getTranslations("ChurchBlocked");

  return (
    <ChurchBlockedView
      body={t(`${reason}.body`)}
      title={t(`${reason}.title`)}
    />
  );
}
