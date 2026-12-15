import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { activeMemberDetail } from "../../../../../../design/fixtures/members";

import { MemberAccountCard } from "./member-account-card";

const meta: Meta<typeof MemberAccountCard> = {
  title: "Members/Cards/MemberAccountCard",
  component: MemberAccountCard,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MemberAccountCard>;

export const Linked: Story = {
  args: {
    member: {
      id: activeMemberDetail.id,
      name: activeMemberDetail.name,
      email: activeMemberDetail.email,
      status: activeMemberDetail.status,
      inactiveSince: activeMemberDetail.inactiveSince,
    },
    account: {
      status: "linked",
      canManage: true,
      user: {
        id: "user-elder-1",
        name: "Ana Sofía García",
        email: "ana.garcia@ekklesiaio.com",
        roles: ["elder"],
        banned: false,
        banReason: null,
        createdAt: "2026-01-15T10:00:00Z",
      },
      invitedEmail: null,
      invitationId: null,
      inviterName: null,
      invitedAt: null,
      banned: false,
      banReason: null,
      notInChurch: false,
      suggestedUser: null,
    },
  },
};

export const NotLinked: Story = {
  args: {
    member: {
      id: activeMemberDetail.id,
      name: activeMemberDetail.name,
      email: activeMemberDetail.email,
      status: activeMemberDetail.status,
      inactiveSince: activeMemberDetail.inactiveSince,
    },
    account: {
      status: "none",
      canManage: true,
      user: null,
      invitedEmail: null,
      invitationId: null,
      inviterName: null,
      invitedAt: null,
      banned: false,
      banReason: null,
      notInChurch: false,
      suggestedUser: null,
    },
  },
};
