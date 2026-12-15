import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  activeMemberDetail,
  inactiveMemberDetail,
} from "../../../../../../design/fixtures/members";

import { MemberContactCard } from "./member-contact-card";

const meta: Meta<typeof MemberContactCard> = {
  title: "Members/Cards/MemberContactCard",
  component: MemberContactCard,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MemberContactCard>;

export const Complete: Story = {
  args: {
    member: activeMemberDetail,
  },
};

export const SparseInactive: Story = {
  args: {
    member: inactiveMemberDetail,
  },
};
