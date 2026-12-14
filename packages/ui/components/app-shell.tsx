"use client";

import type { UnreadCount } from "../lib/notifications/view-types";
import type { ConversationsSignal } from "./sidebar";
import type { ChurchContext, NavItem } from "../navigation";
import type { Locale } from "../lib/locale-shared";
import type { NotificationActions } from "./notifications/notification-bell";
import type { TopbarSearchProps } from "./topbar";
import type { ComponentType } from "react";

import { useEffect, useState } from "react";

import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

type AppShellProps = {
  children: React.ReactNode;
  context: ChurchContext;
  locale: Locale;
  /** The sidebar's Conversations number and unread dot. */
  conversations: ConversationsSignal;
  /** The sidebar's Care number (0 hides it). */
  careBadge: number;
  /** The top bar bell's starting count (and whether the bell shows at all). */
  notifications: UnreadCount;
  /** Optional menu override; defaults to `@ekklesiaio/ui/navigation`'s menu. */
  navItems?: NavItem[];
  onSwitchChurch: (churchId: string) => Promise<{ ok: boolean }>;
  onLocaleChange: (locale: Locale) => Promise<{ ok: boolean }>;
  onBeforeSignOut?: () => Promise<void>;
  SearchComponent?: ComponentType<TopbarSearchProps>;
  notificationActions?: NotificationActions;
};

export const AppShell = ({
  children,
  context,
  locale,
  conversations,
  careBadge,
  notifications,
  navItems,
  onSwitchChurch,
  onLocaleChange,
  onBeforeSignOut,
  SearchComponent,
  notificationActions,
}: AppShellProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Lock body scroll while the mobile sidebar overlay is open.
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    // `--topbar-height` is the sticky top bar's height. Anything else that sticks while the page
    // scrolls (the report list's headers) docks below it with `top-(--topbar-height)`.
    <div className="flex min-h-screen [--topbar-height:4rem] lg:[--topbar-height:72px]">
      <Sidebar
        careBadge={careBadge}
        context={context}
        conversations={conversations}
        isOpen={isSidebarOpen}
        navItems={navItems}
        onNavigate={() => setIsSidebarOpen(false)}
        onSwitchChurch={onSwitchChurch}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          SearchComponent={SearchComponent}
          context={context}
          locale={locale}
          notificationActions={notificationActions}
          notifications={notifications}
          onBeforeSignOut={onBeforeSignOut}
          onLocaleChange={onLocaleChange}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="mx-auto w-full flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};
