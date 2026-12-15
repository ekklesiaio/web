import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { NotificationView } from "../../lib/notifications/view-types";

import { NotificationBell } from "./notification-bell";

const sampleItems: NotificationView[] = [
  {
    id: 1,
    kind: "conversation",
    title: "Mateo Silva replied on GP - #1",
    secondary: "Report · Dec 8",
    unread: true,
    dayKey: "2026-12-12",
    dayLabel: "Today",
    time: "9:41 AM",
    short: "9:41 AM",
    label: "Conversation, Mateo Silva replied on GP - #1, 9:41 AM, unread",
  },
  {
    id: 2,
    kind: "careShared",
    title: "Care log shared with leaders",
    secondary: "Ana Sofía García",
    unread: false,
    dayKey: "2026-12-11",
    dayLabel: "Yesterday",
    time: "4:20 PM",
    short: "Yesterday",
    label: "Care shared, Care log shared with leaders, Yesterday",
  },
];

const meta: Meta<typeof NotificationBell> = {
  title: "UI/Notifications/NotificationBell",
  component: NotificationBell,
};

export default meta;
type Story = StoryObj<typeof NotificationBell>;

export const WithUnread: Story = {
  args: {
    initial: { enabled: true, unread: 3 },
    actions: {
      loadUnreadCount: async () => ({ enabled: true, unread: 3 }),
      loadNotifications: async () => ({
        ok: true,
        page: { items: sampleItems, nextBefore: null },
      }),
      markAllRead: async () => ({ ok: true }),
    },
  },
};

export const EmptyUnread: Story = {
  args: {
    initial: { enabled: true, unread: 0 },
    actions: {
      loadUnreadCount: async () => ({ enabled: true, unread: 0 }),
      loadNotifications: async () => ({
        ok: true,
        page: { items: [], nextBefore: null },
      }),
      markAllRead: async () => ({ ok: true }),
    },
  },
};
