"use client";

import type {
  NotificationActions,
  UnreadCount,
} from "../../lib/notifications/view-types";

import clsx from "clsx";
import NextLink from "next/link";
import { useTranslations } from "next-intl";

import { useUnreadCount } from "../../lib/notifications/use-unread-count";

import { bellButtonClass, BellFace } from "./bell-face";
import { NotificationPopover } from "./notification-popover";

export type { NotificationActions };

/**
 * The top bar's bell (notifications rule 11), for everyone while in-app notifications are on at
 * the server: nothing is drawn when they're off. `initial` is what the layout read; the count then
 * follows navigation and focus. From 1024 px a button opens the popover; below it the bell is a
 * link to `/notifications`. Both are in the markup and CSS shows one, so nothing flashes.
 */
export function NotificationBell({
  initial,
  actions,
}: {
  initial: UnreadCount;
  actions: NotificationActions;
}) {
  const t = useTranslations("Notifications");
  const { enabled, unread } = useUnreadCount(initial, actions.loadUnreadCount);

  if (!enabled) return null;

  // "Notifications, 3 unread", or "Notifications" at 0. The label says the real number; only the
  // badge, where space is short, caps at "99+".
  const label =
    unread > 0 ? t("bellUnread", { count: String(unread) }) : t("bell");

  return (
    <>
      <NextLink
        aria-label={label}
        className={clsx(bellButtonClass, "lg:hidden")}
        href="/notifications"
        prefetch={false}
      >
        <BellFace unread={unread} />
      </NextLink>
      <NotificationPopover actions={actions} label={label} unread={unread} />
    </>
  );
}
