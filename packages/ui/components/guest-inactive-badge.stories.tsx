import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { GuestInactiveBadge } from "./guest-inactive-badge";

const meta: Meta<typeof GuestInactiveBadge> = {
  title: "UI/Display/GuestInactiveBadge",
  component: GuestInactiveBadge,
};

export default meta;
type Story = StoryObj<typeof GuestInactiveBadge>;

export const Default: Story = {};
