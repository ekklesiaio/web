import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { useLocale } from "next-intl";

import { oneChurchContext } from "../../../apps/design/fixtures/churches";

import { Topbar } from "./topbar";

function TopbarPreview({ unread = 3 }: { unread?: number }) {
  const locale = useLocale() === "en" ? "en" : "es";

  return (
    <Topbar
      context={oneChurchContext}
      locale={locale}
      notificationActions={{
        loadUnreadCount: async () => ({ enabled: true, unread }),
        loadNotifications: async () => ({
          ok: true,
          page: { items: [], nextBefore: null },
        }),
        markAllRead: async () => ({ ok: true }),
      }}
      notifications={{ enabled: true, unread }}
      onLocaleChange={async () => ({ ok: true })}
      onMenuClick={() => {}}
    />
  );
}

const meta: Meta<typeof TopbarPreview> = {
  title: "UI/Shell/Topbar",
  component: TopbarPreview,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof TopbarPreview>;

export const Default: Story = {};

export const NoUnread: Story = {
  args: {
    unread: 0,
  },
};
