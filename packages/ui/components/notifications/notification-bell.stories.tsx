import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { NotificationView } from "../../lib/notifications/view-types";

import { NotificationBell } from "./notification-bell";

const sampleItems: NotificationView[] = [
  {
    id: 1,
    kind: "conversation",
    title: "Mateo Silva respondió en GP - #1",
    secondary: "Reporte · 8 dic",
    unread: true,
    dayKey: "2026-12-12",
    dayLabel: "Hoy",
    time: "9:41 a.m.",
    short: "9:41 a.m.",
    label:
      "Conversación, Mateo Silva respondió en GP - #1, 9:41 a.m., sin leer",
  },
  {
    id: 2,
    kind: "careShared",
    title: "Registro de cuidado compartido con líderes",
    secondary: "Ana Sofía García",
    unread: false,
    dayKey: "2026-12-11",
    dayLabel: "Ayer",
    time: "4:20 p.m.",
    short: "Ayer",
    label:
      "Cuidado compartido, Registro de cuidado compartido con líderes, Ayer",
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
