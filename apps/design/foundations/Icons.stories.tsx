import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  CalendarXIcon,
  ChevronDownIcon,
  CloseIcon,
  DoubleCheckIcon,
  MenuIcon,
} from "@ekklesiaio/ui/components/icons";
import {
  BellIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  HeartIcon,
  HomeIcon,
  LockClosedIcon,
  SparklesIcon,
  UserGroupIcon,
  UserPlusIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const customIcons = [
  { name: "ChevronDownIcon", Icon: ChevronDownIcon },
  { name: "MenuIcon", Icon: MenuIcon },
  { name: "CloseIcon", Icon: CloseIcon },
  { name: "CalendarXIcon", Icon: CalendarXIcon },
  { name: "DoubleCheckIcon", Icon: DoubleCheckIcon },
];

const shellHeroicons = [
  { name: "HomeIcon", Icon: HomeIcon },
  { name: "UsersIcon", Icon: UsersIcon },
  { name: "UserPlusIcon", Icon: UserPlusIcon },
  { name: "UserGroupIcon", Icon: UserGroupIcon },
  { name: "ChatBubbleLeftRightIcon", Icon: ChatBubbleLeftRightIcon },
  { name: "HeartIcon", Icon: HeartIcon },
  { name: "CalendarDaysIcon", Icon: CalendarDaysIcon },
  { name: "SparklesIcon", Icon: SparklesIcon },
  { name: "LockClosedIcon", Icon: LockClosedIcon },
  { name: "BellIcon", Icon: BellIcon },
];

function IconsView() {
  return (
    <div className="space-y-8 p-6">
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-heading">
            Custom Brand & UI Icons
          </h2>
          <p className="text-sm text-muted">
            From{" "}
            <code className="font-mono">packages/ui/components/icons.tsx</code>.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {customIcons.map(({ name, Icon }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-3 rounded-card border border-border bg-surface p-4"
            >
              <Icon className="h-6 w-6 text-foreground" />
              <span className="font-mono text-xs text-muted">{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-heading">
            Shell & Navigation Heroicons (24/outline)
          </h2>
          <p className="text-sm text-muted">
            Used across the sidebar rail and topbar.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {shellHeroicons.map(({ name, Icon }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-3 rounded-card border border-border bg-surface p-4"
            >
              <Icon className="h-6 w-6 text-foreground" />
              <span className="font-mono text-xs text-muted">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Foundations/Icons",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Overview: StoryObj = {
  render: () => <IconsView />,
};
