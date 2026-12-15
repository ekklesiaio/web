import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { AccountStatusCell } from "./account-status-cell";

const meta: Meta<typeof AccountStatusCell> = {
  title: "Members/Badges/AccountStatusCell",
  component: AccountStatusCell,
};

export default meta;
type Story = StoryObj<typeof AccountStatusCell>;

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <AccountStatusCell status="linked" />
      <AccountStatusCell status="invited" />
      <AccountStatusCell signInOff status="linked" />
      <AccountStatusCell status="none" />
    </div>
  ),
};
