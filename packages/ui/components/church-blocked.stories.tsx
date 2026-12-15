import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchBlock } from "./church-blocked";

import { useTranslations } from "next-intl";

import { ChurchBlockedView } from "./church-blocked";

function ChurchBlockedPreview({ reason }: { reason: ChurchBlock }) {
  const t = useTranslations("ChurchBlocked");

  return (
    <ChurchBlockedView
      body={t(`${reason}.body`)}
      title={t(`${reason}.title`)}
    />
  );
}

const meta: Meta<typeof ChurchBlockedPreview> = {
  title: "UI/Shell/ChurchBlocked",
  component: ChurchBlockedPreview,
};

export default meta;
type Story = StoryObj<typeof ChurchBlockedPreview>;

export const NoActiveChurch: Story = {
  args: {
    reason: "noActiveChurch",
  },
};

export const ChurchNotSetUp: Story = {
  args: {
    reason: "churchNotSetUp",
  },
};
