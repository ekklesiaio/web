import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  activeMemberSummary,
  inactiveMemberSummary,
  unlinkedMemberSummary,
} from "../../../../../design/fixtures/members";

import MemberCardSummary from "./member-card-summary";

const meta: Meta<typeof MemberCardSummary> = {
  title: "Members/Cards/MemberCardSummary",
  component: MemberCardSummary,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MemberCardSummary>;

export const ActiveLinked: Story = {
  args: {
    member: activeMemberSummary,
    status: "linked",
    tab: "active",
  },
};

export const Unlinked: Story = {
  args: {
    member: unlinkedMemberSummary,
    status: "none",
    tab: "active",
  },
};

export const InactiveInAllTab: Story = {
  args: {
    member: inactiveMemberSummary,
    tab: "all",
  },
};
