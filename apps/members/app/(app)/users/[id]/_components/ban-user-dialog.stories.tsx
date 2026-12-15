import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";
import { Button } from "@heroui/react";

import { BanUserDialog } from "./ban-user-dialog";

function BanUserDialogPreview() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button variant="danger" onPress={() => setIsOpen(true)}>
        Open dialog
      </Button>
      <BanUserDialog
        error={null}
        isOpen={isOpen}
        isPending={false}
        userName="Luis Ramírez"
        onOpenChange={setIsOpen}
        onSubmit={() => setIsOpen(false)}
      />
    </div>
  );
}

const meta: Meta<typeof BanUserDialogPreview> = {
  title: "Members/Dialogs/BanUserDialog",
  component: BanUserDialogPreview,
};

export default meta;
type Story = StoryObj<typeof BanUserDialogPreview>;

export const Default: Story = {};
