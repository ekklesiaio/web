import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { StatusBadge } from "./status-badge";

const meta: Meta<typeof StatusBadge> = {
  title: "UI/Display/StatusBadge",
  component: StatusBadge,
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <StatusBadge tone="success">Active</StatusBadge>
      <StatusBadge tone="warning" variant="ring-dot">
        Pending
      </StatusBadge>
      <StatusBadge tone="danger">Closed</StatusBadge>
      <StatusBadge tone="neutral" variant="ring-dot">
        Inactive
      </StatusBadge>
      <StatusBadge tone="accent">Leader</StatusBadge>
    </div>
  ),
};
