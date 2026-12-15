import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { MemberForm } from "./member-form";

const meta: Meta<typeof MemberForm> = {
  title: "Members/Forms/MemberForm",
  component: MemberForm,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MemberForm>;

export const NewMember: Story = {
  args: {
    cancelHref: "/members",
    canInvite: true,
  },
};

export const EditMember: Story = {
  args: {
    memberId: "1",
    cancelHref: "/members/1",
    canEditEmail: true,
    initial: {
      name: "Ana Sofía García",
      email: "ana.garcia@ekklesiaio.com",
      phone: "+52 55 1234 5678",
      address: "Av. Reforma 222, Col. Juárez, CDMX",
      birthDate: "1990-05-14",
      sex: "female",
    },
  },
};
