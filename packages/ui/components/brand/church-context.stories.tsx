import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ChurchContext } from "../../navigation";

import { ChurchContextCard } from "./church-context";

const ministry = {
  id: "min-centro-cristiano",
  name: "Centro Cristiano",
  slug: "centro-cristiano",
  initial: "CC",
  logoUrl: null,
};

const singleChurchContext: ChurchContext = {
  ministry,
  church: {
    id: "church-norte",
    name: "Campus Norte",
    slug: "campus-norte",
    ministry,
  },
  churches: [
    {
      id: "church-norte",
      name: "Campus Norte",
      slug: "campus-norte",
      ministry,
    },
  ],
};

const multiChurchContext: ChurchContext = {
  ministry,
  church: singleChurchContext.church,
  churches: [
    ...singleChurchContext.churches,
    {
      id: "church-sur",
      name: "Campus Sur",
      slug: "campus-sur",
      ministry,
    },
  ],
};

const meta: Meta<typeof ChurchContextCard> = {
  title: "UI/Brand/ChurchContextCard",
  component: ChurchContextCard,
  decorators: [
    (Story) => (
      <div className="w-64 rounded-card bg-rail p-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChurchContextCard>;

export const SingleChurch: Story = {
  args: {
    context: singleChurchContext,
    onSwitchChurch: async () => ({ ok: true }),
  },
};

export const MultiChurchSwitcher: Story = {
  args: {
    context: multiChurchContext,
    onSwitchChurch: async () => ({ ok: true }),
  },
};
