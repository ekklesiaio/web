import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  oneChurchContext,
  twoChurchesContext,
} from "../../../../apps/design/fixtures/churches";

import { ChurchContextCard } from "./church-context";

const meta: Meta<typeof ChurchContextCard> = {
  title: "UI/Brand/ChurchContextCard",
  component: ChurchContextCard,
  decorators: [
    (Story) => (
      <div className="w-64 rounded-card bg-rail p-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChurchContextCard>;

export const SingleChurch: Story = {
  args: {
    context: oneChurchContext,
    onSwitchChurch: async () => ({ ok: true }),
  },
};

export const MultiChurchSwitcher: Story = {
  args: {
    context: twoChurchesContext,
    onSwitchChurch: async () => ({ ok: true }),
  },
};
