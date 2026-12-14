"use client";

import type { UnreadCount } from "@ekklesiaio/ui/lib/notifications/view-types";
import type { ChurchContext } from "@ekklesiaio/ui/navigation";
import type { Locale } from "@ekklesiaio/ui/lib/locale-shared";
import type { ConversationsSignal } from "@ekklesiaio/ui/shell";

import { AppShell } from "@ekklesiaio/ui/shell";

import {
  loadNotifications,
  loadUnreadCount,
  markAllNotificationsReadAction,
} from "@/app/(app)/_actions/in-app-notification-actions";
import { setLocale } from "@/app/(app)/_actions/set-locale";
import { switchChurch } from "@/app/(app)/_actions/switch-church";
import { MemberSearch } from "@/components/member-search";
import { RegisterServiceWorker } from "@/components/push/register-service-worker";
import { removePushSubscriptionBeforeSignOut } from "@/lib/push/sign-out-cleanup";

type MembersAppShellProps = {
  children: React.ReactNode;
  context: ChurchContext;
  locale: Locale;
  conversations: ConversationsSignal;
  careBadge: number;
  notifications: UnreadCount;
};

const notificationActions = {
  loadUnreadCount,
  loadNotifications,
  markAllRead: markAllNotificationsReadAction,
};

export function MembersAppShell({
  children,
  context,
  locale,
  conversations,
  careBadge,
  notifications,
}: MembersAppShellProps) {
  return (
    <>
      <RegisterServiceWorker />
      <AppShell
        SearchComponent={MemberSearch}
        careBadge={careBadge}
        context={context}
        conversations={conversations}
        locale={locale}
        notificationActions={notificationActions}
        notifications={notifications}
        onBeforeSignOut={removePushSubscriptionBeforeSignOut}
        onLocaleChange={setLocale}
        onSwitchChurch={switchChurch}
      >
        {children}
      </AppShell>
    </>
  );
}
