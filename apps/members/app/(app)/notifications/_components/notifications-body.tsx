import { getLocale } from "@ekklesiaio/ui/lib/locale";

import { NotificationsList } from "./notifications-list";

import { listNotifications } from "@/api/notifications-api/client";
import { toNotificationViews } from "@/lib/notifications/entry";

const PAGE_SIZE = 20;

/**
 * The first page of entries, which waits for the API. The page renders its header first and puts
 * this inside a Suspense boundary; the unread count (and the "off" 404) is read before it.
 */
export async function NotificationsBody({ unread }: { unread: number }) {
  const [page, locale] = await Promise.all([
    listNotifications({ limit: PAGE_SIZE }),
    getLocale(),
  ]);

  return (
    <NotificationsList
      initial={{
        items: await toNotificationViews(page.items, locale),
        nextBefore: page.nextBefore,
      }}
      pageSize={PAGE_SIZE}
      unread={unread}
    />
  );
}
