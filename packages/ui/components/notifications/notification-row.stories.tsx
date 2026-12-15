import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { NotificationView } from "../../lib/notifications/view-types";

import { NotificationRow } from "./notification-row";

const sampleNotifications: NotificationView[] = [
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
    kind: "submitted",
    title: "GP - #4 submitted a report",
    secondary: "12 attended",
    unread: false,
    dayKey: "2026-12-12",
    dayLabel: "Today",
    time: "8:15 AM",
    short: "8:15 AM",
    label: "Submitted, GP - #4 submitted a report, 8:15 AM",
  },
  {
    id: 3,
    kind: "reminder",
    title: "Weekly report reminder",
    secondary: "Week of Dec 7",
    unread: true,
    dayKey: "2026-12-11",
    dayLabel: "Yesterday",
    time: "6:00 PM",
    short: "Yesterday",
    label: "Reminder, Weekly report reminder, Yesterday, unread",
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
