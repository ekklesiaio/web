import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RoleBadge, RoleBadges } from "./role-badge";

const meta: Meta<typeof RoleBadge> = {
  title: "Members/Badges/RoleBadge",
  component: RoleBadge,
};

export default meta;
type Story = StoryObj<typeof RoleBadge>;

export const AllRoles: Story = {
  render: () => (
    <div className="space-y-3">
      <RoleBadges
        roles={["admin", "elder", "smallGroupLeader", "deacon", "user"]}
      />
      <RoleBadge name={null} />
    </div>
  ),
};
