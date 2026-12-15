import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { InitialsAvatar } from "./initials-avatar";

const meta: Meta<typeof InitialsAvatar> = {
  title: "UI/Display/InitialsAvatar",
  component: InitialsAvatar,
};

export default meta;
type Story = StoryObj<typeof InitialsAvatar>;

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <InitialsAvatar name="Marco Antonio Pérez" size="sm" />
      <InitialsAvatar name="Petra Morales" size="md" />
      <InitialsAvatar name="Carlos Mendoza" size="lg" />
      <InitialsAvatar name="Elena Rojas" size="xl" />
      <InitialsAvatar muted name="Luis Ramírez" size="lg" />
    </div>
  ),
};
