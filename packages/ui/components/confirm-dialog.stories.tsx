import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";
import { Button } from "@heroui/react";

import { ConfirmDialog } from "./confirm-dialog";

function ConfirmDialogPreview({
  tone = "default",
}: {
  tone?: "default" | "danger";
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button
        variant={tone === "danger" ? "danger" : "primary"}
        onPress={() => setIsOpen(true)}
      >
        Open dialog
      </Button>
      <ConfirmDialog
        confirmLabel={tone === "danger" ? "Remove member" : "Confirm"}
        isOpen={isOpen}
        title={
          tone === "danger" ? "Remove from church?" : "Grant admin access?"
        }
        tone={tone}
        onConfirm={() => {}}
        onOpenChange={setIsOpen}
      >
        {tone === "danger"
          ? "They will lose access to this church immediately."
          : "Admins can manage roles and church settings."}
      </ConfirmDialog>
    </div>
  );
}

const meta: Meta<typeof ConfirmDialogPreview> = {
  title: "UI/Display/ConfirmDialog",
  component: ConfirmDialogPreview,
};

export default meta;
type Story = StoryObj<typeof ConfirmDialogPreview>;

export const Default: Story = {
  args: {
    tone: "default",
  },
};

export const Danger: Story = {
  args: {
    tone: "danger",
  },
};
