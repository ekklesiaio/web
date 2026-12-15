import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { twoChurchesContext } from "../../../apps/design/fixtures/churches";

import { Sidebar } from "./sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "UI/Shell/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      navigation: {
        pathname: "/members",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-background">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: {
    context: twoChurchesContext,
    isOpen: false,
    onNavigate: () => {},
    onSwitchChurch: async () => ({ ok: true }),
    conversations: { waiting: 2, unread: true },
    careBadge: 3,
  },
};

export const MobileDrawerOpen: Story = {
  args: {
    ...Default.args,
    isOpen: true,
  },
};
