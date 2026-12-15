import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  activeMemberDetail,
  inactiveMemberDetail,
} from "../../../../../../design/fixtures/members";

import { MemberGroupsCard } from "./member-groups-card";

const meta: Meta<typeof MemberGroupsCard> = {
  title: "Members/Cards/MemberGroupsCard",
  component: MemberGroupsCard,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MemberGroupsCard>;

export const ActiveGroups: Story = {
  args: {
    smallGroups: activeMemberDetail.smallGroups,
    leaders: {
      1: "Ana Sofía García",
      4: "Elena Rojas",
    },
  },
};

export const PastGroups: Story = {
  args: {
    smallGroups: [],
    pastGroups: inactiveMemberDetail.pastSmallGroups,
  },
};

export const Empty: Story = {
  args: {
    smallGroups: [],
  },
};
