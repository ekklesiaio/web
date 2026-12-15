import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchContext } from "../navigation";

import { Sidebar } from "./sidebar";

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

const meta: Meta<typeof Sidebar> = {
  title: "UI/Shell/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
    nextjs: {
      navigation: {
        pathname: "/members",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-background">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: {
    context: sampleContext,
    isOpen: false,
    onNavigate: () => {},
    onSwitchChurch: async () => ({ ok: true }),
    conversations: { waiting: 2, unread: true },
    careBadge: 3,
  },
};

export const MobileDrawerOpen: Story = {
  args: {
    ...Default.args,
    isOpen: true,
  },
};
