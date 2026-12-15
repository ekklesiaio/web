import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { InactiveBadge } from "./inactive-badge";

const meta: Meta<typeof InactiveBadge> = {
  title: "Members/Badges/InactiveBadge",
  component: InactiveBadge,
};

export default meta;
type Story = StoryObj<typeof InactiveBadge>;

export const Default: Story = {};
