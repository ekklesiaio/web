import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ForgotPasswordForm } from "./forgot-password-form";

const meta: Meta<typeof ForgotPasswordForm> = {
  title: "Members/Forms/ForgotPasswordForm",
  component: ForgotPasswordForm,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md rounded-card border border-border bg-surface p-6">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ForgotPasswordForm>;

export const Default: Story = {
  args: {
    initialEmail: null,
  },
};

export const PrefilledEmail: Story = {
  args: {
    initialEmail: "mateo.silva@ekklesiaio.com",
  },
};
