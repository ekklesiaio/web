import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { EkklesiaioLogo } from "./ekklesiaio-logo";

const meta: Meta<typeof EkklesiaioLogo> = {
  title: "UI/Brand/EkklesiaioLogo",
  component: EkklesiaioLogo,
};

export default meta;
type Story = StoryObj<typeof EkklesiaioLogo>;

export const Auto: Story = {
  args: {
    tone: "auto",
  },
};

export const OnDark: Story = {
  args: {
    tone: "on-dark",
  },
  decorators: [
    (Story) => (
      <div className="inline-block rounded-card bg-navy-900 p-6">
        <Story />
      </div>
    ),
  ],
};

export const QuietOnDark: Story = {
  args: {
    tone: "quiet-on-dark",
    size: 20,
  },
  decorators: [
    (Story) => (
      <div className="inline-block rounded-card bg-navy-900 p-6">
        <Story />
      </div>
    ),
  ],
};
