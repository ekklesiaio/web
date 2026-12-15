import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { InactiveReasonChip } from "./inactive-reason-chip";

const meta: Meta<typeof InactiveReasonChip> = {
  title: "UI/Display/InactiveReasonChip",
  component: InactiveReasonChip,
};

export default meta;
type Story = StoryObj<typeof InactiveReasonChip>;

export const AllReasons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <InactiveReasonChip reason="moved_away" />
      <InactiveReasonChip reason="transferred" />
      <InactiveReasonChip reason="stopped_attending" />
      <InactiveReasonChip reason="church_discipline" />
      <InactiveReasonChip reason="deceased" />
      <InactiveReasonChip reason="other" />
    </div>
  ),
};
