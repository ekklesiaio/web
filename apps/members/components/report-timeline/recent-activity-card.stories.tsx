import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { PersonTimeline } from "@/api/small-groups-api/types";

import { RecentActivityCard } from "./recent-activity-card";

const sampleTimeline: PersonTimeline = {
  person: { type: "member", id: 1, name: "Ana Sofía García" },
  from: null,
  to: null,
  earliestDate: "2026-12-01",
  groups: [{ id: 1, name: "GP - #1", audience: "members" }],
  counts: {
    notes: 1,
    prayer: 1,
    praise: 0,
    followUp: 0,
    careLog: 0,
    care: 0,
  },
  entries: [
    {
      kind: "report",
      date: "2026-12-08",
      report: {
        reportId: 14,
        meetingDate: "2026-12-08",
        smallGroup: {
          id: 1,
          name: "GP - #1",
          audience: "members",
        },
        attendance: {
          role: "leader",
          attendedGroup: true,
          attendedChurch: true,
        },
        observation: null,
        items: [
          {
            id: 101,
            section: "praise",
            segments: [
              {
                type: "text",
                text: "Shared a testimony about family reconciliation.",
              },
            ],
            prayerRequest: null,
          },
        ],
      },
    },
  ],
};

const meta: Meta<typeof RecentActivityCard> = {
  title: "Members/Cards/RecentActivityCard",
  component: RecentActivityCard,
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RecentActivityCard>;

export const ElderView: Story = {
  args: {
    timeline: sampleTimeline,
    timelineHref: "/members/1/timeline",
    viewer: "elder",
    openGroups: [1],
  },
};
