import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";

import { ChurchRolesField } from "./church-roles-field";

function ChurchRolesFieldPreview({
  canGiveAdmin = false,
}: {
  canGiveAdmin?: boolean;
}) {
  const [roles, setRoles] = useState<string[]>(["elder", "smallGroupLeader"]);

  return (
    <div className="max-w-sm">
      <ChurchRolesField
        canGiveAdmin={canGiveAdmin}
        value={roles}
        onChange={setRoles}
      />
    </div>
  );
}

const meta: Meta<typeof ChurchRolesFieldPreview> = {
  title: "Members/Forms/ChurchRolesField",
  component: ChurchRolesFieldPreview,
};

export default meta;
type Story = StoryObj<typeof ChurchRolesFieldPreview>;

export const AsElder: Story = {
  args: {
    canGiveAdmin: false,
  },
};

export const AsAdmin: Story = {
  args: {
    canGiveAdmin: true,
  },
};
