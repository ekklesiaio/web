import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useState } from "react";

import { SexField } from "./sex-field";

function SexFieldPreview({ initial = "" }: { initial?: string }) {
  const [value, setValue] = useState(initial);

  return (
    <div className="max-w-xs">
      <SexField disabled={false} value={value} onChange={setValue} />
    </div>
  );
}

const meta: Meta<typeof SexFieldPreview> = {
  title: "Members/Forms/SexField",
  component: SexFieldPreview,
};

export default meta;
type Story = StoryObj<typeof SexFieldPreview>;

export const Empty: Story = {
  args: {
    initial: "",
  },
};

export const Selected: Story = {
  args: {
    initial: "female",
  },
};
