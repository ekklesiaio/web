import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";
import { Button } from "@heroui/react";

import { ReactivateMemberDialog } from "./reactivate-member-dialog";

function ReactivateMemberDialogPreview({
  removedFromChurch = false,
}: {
  removedFromChurch?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onPress={() => setIsOpen(true)}>Open dialog</Button>
      <ReactivateMemberDialog
        isOpen={isOpen}
        member={{ id: 3, name: "Luis Ramírez" }}
        removedFromChurch={removedFromChurch}
        onDone={() => setIsOpen(false)}
        onOpenChange={setIsOpen}
      />
    </div>
  );
}

const meta: Meta<typeof ReactivateMemberDialogPreview> = {
  title: "Members/Dialogs/ReactivateMemberDialog",
  component: ReactivateMemberDialogPreview,
};

export default meta;
type Story = StoryObj<typeof ReactivateMemberDialogPreview>;

export const Default: Story = {
  args: {
    removedFromChurch: false,
  },
};

export const RemovedFromChurch: Story = {
  args: {
    removedFromChurch: true,
  },
};
