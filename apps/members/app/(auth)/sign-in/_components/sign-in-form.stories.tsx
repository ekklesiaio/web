import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SignInForm } from "./sign-in-form";

const meta: Meta<typeof SignInForm> = {
  title: "Members/Forms/SignInForm",
  component: SignInForm,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md rounded-card border border-border bg-surface p-6">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SignInForm>;

export const Default: Story = {
  args: {
    initialEmail: null,
    notice: null,
    returnTo: "/",
  },
};

export const WithNotice: Story = {
  args: {
    initialEmail: "mateo.silva@ekklesiaio.com",
    notice: "passwordReset",
    returnTo: "/",
  },
};
