import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PrayerStatusBadge } from "./prayer-status-badge";

const meta: Meta<typeof PrayerStatusBadge> = {
  title: "Members/Badges/PrayerStatusBadge",
  component: PrayerStatusBadge,
};

export default meta;
type Story = StoryObj<typeof PrayerStatusBadge>;

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <PrayerStatusBadge status="praying" />
      <PrayerStatusBadge status="answered" />
      <PrayerStatusBadge status="closed" />
    </div>
  ),
};
