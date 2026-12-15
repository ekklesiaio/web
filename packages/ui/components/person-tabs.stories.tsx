import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PersonTabs } from "./person-tabs";

const meta: Meta<typeof PersonTabs> = {
  title: "UI/Display/PersonTabs",
  component: PersonTabs,
};

export default meta;
type Story = StoryObj<typeof PersonTabs>;

export const ProfileActive: Story = {
  args: {
    basePath: "/members/1",
    current: "profile",
    name: "Ana Sofía García",
  },
};

export const TimelineActive: Story = {
  args: {
    basePath: "/guests/7",
    current: "timeline",
    name: "Mateo Rivera",
  },
};
