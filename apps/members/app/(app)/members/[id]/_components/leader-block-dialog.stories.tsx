import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";
import { Button } from "@heroui/react";

import { LeaderBlockDialog } from "./leader-block-dialog";

function LeaderBlockDialogPreview() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onPress={() => setIsOpen(true)}>Open dialog</Button>
      <LeaderBlockDialog
        groups={
          isOpen
            ? [
                { id: 1, name: "GP - #1" },
                { id: 4, name: "Mujeres de Fe" },
              ]
            : null
        }
        memberName="Ana Sofía García"
        onOpenChange={setIsOpen}
      />
    </div>
  );
}

const meta: Meta<typeof LeaderBlockDialogPreview> = {
  title: "Members/Dialogs/LeaderBlockDialog",
  component: LeaderBlockDialogPreview,
};

export default meta;
type Story = StoryObj<typeof LeaderBlockDialogPreview>;

export const Default: Story = {};
