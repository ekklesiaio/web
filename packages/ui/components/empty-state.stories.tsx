import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { UsersIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/react";

import { EmptyState } from "./empty-state";

const meta: Meta<typeof EmptyState> = {
  title: "UI/Display/EmptyState",
  component: EmptyState,
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    icon: UsersIcon,
    title: "No members yet",
    children:
      "Add your first church member or adjust the search filters to see results.",
    action: <Button>Add member</Button>,
  },
};
