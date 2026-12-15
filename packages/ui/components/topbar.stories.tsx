import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchContext } from "../navigation";

import { useLocale } from "next-intl";

import { Topbar } from "./topbar";

const sampleContext: ChurchContext = {
  ministry: {
    id: "min-centro-cristiano",
    name: "Centro Cristiano",
    slug: "centro-cristiano",
    initial: "CC",
    logoUrl: null,
  },
  church: {
    id: "church-norte",
    name: "Campus Norte",
    slug: "campus-norte",
    ministry: {
      id: "min-centro-cristiano",
      name: "Centro Cristiano",
      slug: "centro-cristiano",
      initial: "CC",
      logoUrl: null,
    },
  },
  churches: [
    {
      id: "church-norte",
      name: "Campus Norte",
      slug: "campus-norte",
      ministry: {
        id: "min-centro-cristiano",
        name: "Centro Cristiano",
        slug: "centro-cristiano",
        initial: "CC",
        logoUrl: null,
      },
    },
  ],
};

function TopbarPreview({ unread = 3 }: { unread?: number }) {
  const locale = useLocale() === "en" ? "en" : "es";

  return (
    <Topbar
      context={sampleContext}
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
