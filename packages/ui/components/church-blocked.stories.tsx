import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchBlock } from "./church-blocked";

import { BuildingOfficeIcon } from "@heroicons/react/24/outline";
import { useTranslations } from "next-intl";

import { EmptyState } from "./empty-state";

/**
 * `ChurchBlocked` itself is an async Server Component (`next-intl/server`);
 * this story renders the identical `EmptyState` layout using client translations.
 */
function ChurchBlockedPreview({ reason }: { reason: ChurchBlock }) {
  const t = useTranslations("ChurchBlocked");

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-xl items-center">
      <EmptyState
        as="h1"
        className="w-full"
        icon={BuildingOfficeIcon}
        title={t(`${reason}.title`)}
      >
        {t(`${reason}.body`)}
      </EmptyState>
    </div>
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
