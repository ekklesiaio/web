import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { sessionFixtures } from "../../../../../../design/fixtures/sessions";

import { MyAccountCard } from "./my-account-card";

const meta: Meta<typeof MyAccountCard> = {
  title: "Members/Cards/MyAccountCard",
  component: MyAccountCard,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MyAccountCard>;

export const Default: Story = {
  args: {
    user: sessionFixtures.elder.user,
    roles: sessionFixtures.elder.roles,
  },
};

export const Stacked: Story = {
  args: {
    user: sessionFixtures.smallGroupLeader.user,
    roles: sessionFixtures.smallGroupLeader.roles,
    stacked: true,
  },
};
