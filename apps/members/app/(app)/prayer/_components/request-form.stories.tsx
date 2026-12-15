import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RequestForm } from "./request-form";

const meta: Meta<typeof RequestForm> = {
  title: "Members/Forms/RequestForm",
  component: RequestForm,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RequestForm>;

export const NewRequest: Story = {
  args: {
    groups: [
      { id: 1, name: "GP - #1" },
      { id: 4, name: "Mujeres de Fe" },
    ],
    today: "2026-12-15",
  },
};
