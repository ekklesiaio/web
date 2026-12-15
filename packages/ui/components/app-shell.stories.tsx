import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchContext } from "../navigation";

import { useLocale } from "next-intl";

import { AppShell } from "./app-shell";

const twoChurchesContext: ChurchContext = {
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
    {
      id: "church-sur",
      name: "Campus Sur",
      slug: "campus-sur",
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

function AppShellPreview({
  careBadge = 2,
  unreadConversations = 3,
  unreadNotifications = 4,
}: {
  careBadge?: number;
  unreadConversations?: number;
  unreadNotifications?: number;
}) {
  const locale = useLocale() === "en" ? "en" : "es";

  return (
    <AppShell
      careBadge={careBadge}
      context={twoChurchesContext}
      conversations={{
        waiting: unreadConversations,
        unread: unreadConversations > 0,
      }}
      locale={locale}
      notificationActions={{
        loadUnreadCount: async () => ({
          enabled: true,
          unread: unreadNotifications,
        }),
        loadNotifications: async () => ({
          ok: true,
          page: { items: [], nextBefore: null },
        }),
        markAllRead: async () => ({ ok: true }),
      }}
      notifications={{ enabled: true, unread: unreadNotifications }}
      onLocaleChange={async () => ({ ok: true })}
      onSwitchChurch={async () => ({ ok: true })}
    >
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-semibold text-heading">
          Shell Preview
        </h1>
        <p className="text-sm text-muted">
          Use the toolbar Session, Locale, Theme, and Viewport controls to
          inspect navigation visibility and responsive behaviour.
        </p>
      </div>
    </AppShell>
  );
}

const meta: Meta<typeof AppShellPreview> = {
  title: "UI/Shell/AppShell",
  component: AppShellPreview,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof AppShellPreview>;

export const Default: Story = {};

export const QuietBadges: Story = {
  args: {
    careBadge: 0,
    unreadConversations: 0,
    unreadNotifications: 0,
  },
};
