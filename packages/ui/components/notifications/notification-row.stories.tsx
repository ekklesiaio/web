import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { NotificationView } from "../../lib/notifications/view-types";

import { NotificationRow } from "./notification-row";

const sampleNotifications: NotificationView[] = [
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
    kind: "submitted",
    title: "GP - #4 envió un reporte",
    secondary: "12 asistieron",
    unread: false,
    dayKey: "2026-12-12",
    dayLabel: "Hoy",
    time: "8:15 a.m.",
    short: "8:15 a.m.",
    label: "Enviado, GP - #4 envió un reporte, 8:15 a.m.",
  },
  {
    id: 3,
    kind: "reminder",
    title: "Recordatorio de reporte semanal",
    secondary: "Semana del 7 dic",
    unread: true,
    dayKey: "2026-12-11",
    dayLabel: "Ayer",
    time: "6:00 p.m.",
    short: "Ayer",
    label: "Recordatorio, Recordatorio de reporte semanal, Ayer, sin leer",
  },
];

const meta: Meta<typeof NotificationRow> = {
  title: "UI/Notifications/NotificationRow",
  component: NotificationRow,
};

export default meta;
type Story = StoryObj<typeof NotificationRow>;

export const PageRows: Story = {
  render: () => (
    <div className="max-w-xl divide-y divide-separator rounded-card border border-border bg-surface">
      {sampleNotifications.map((item) => (
        <NotificationRow key={item.id} item={item} variant="page" />
      ))}
    </div>
  ),
};

export const PopoverRows: Story = {
  render: () => (
    <div className="w-80 divide-y divide-separator rounded-card border border-border bg-surface">
      {sampleNotifications.map((item) => (
        <NotificationRow key={item.id} item={item} variant="popover" />
      ))}
    </div>
  ),
};
