import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { PersonTimeline } from "@/api/small-groups-api/types";

import { TimelineCard } from "./timeline-card";

const sampleTimeline: PersonTimeline = {
  person: { type: "member", id: 1, name: "Ana Sofía García" },
  from: "2026-09-01",
  to: "2026-12-15",
  earliestDate: null,
  groups: [],
  counts: {
    notes: 0,
    prayer: 0,
    praise: 0,
    followUp: 0,
    careLog: 0,
    care: 0,
  },
  entries: [],
};

const meta: Meta<typeof TimelineCard> = {
  title: "Members/Timeline/TimelineCard",
  component: TimelineCard,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TimelineCard>;

export const EmptyTimeline: Story = {
  args: {
    timeline: sampleTimeline,
    query: {
      range: { kind: "3m", from: "2026-09-01", to: "2026-12-15" },
      groupId: null,
    },
    today: "2026-12-15",
    viewer: "elder",
    kind: "member",
    openGroups: [1],
    care: true,
    canLogCare: true,
    viewerMemberId: 1,
  },
};
