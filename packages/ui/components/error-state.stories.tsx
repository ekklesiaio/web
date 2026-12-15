import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ErrorState } from "./error-state";

const meta: Meta<typeof ErrorState> = {
  title: "UI/Display/ErrorState",
  component: ErrorState,
};

export default meta;
type Story = StoryObj<typeof ErrorState>;

export const Default: Story = {
  args: {
    error: new Error("Failed to load church data"),
    reset: () => {},
  },
};
