import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { GroupActivity } from "@/api/insights-api/types";

import { makeActivityFormats } from "./format";
import { GroupActivityCard } from "./group-activity-card";

const sampleGroup: GroupActivity = {
  smallGroup: {
    id: 1,
    name: "GP - #1",
  },
  leaders: [{ memberId: 1, name: "Ana Sofía García", role: "leader" }],
  reports: {
    expected: 8,
    filed: 6,
    notHeld: 1,
    notFiled: 1,
    medianDaysToSubmit: 1.2,
    submittedWithin2DaysShare: 0.83,
    observationsPerReport: 1.5,
    itemsPerReport: 2.3,
  },
  conversations: {
    medianReplyHours: 4.2,
    unanswered: 1,
  },
  peopleReached: {
    reached: 10,
    roster: 12,
  },
};

const meta: Meta<typeof GroupActivityCard> = {
  title: "Members/Cards/GroupActivityCard",
  component: GroupActivityCard,
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GroupActivityCard>;

export const Default: Story = {
  args: {
    group: sampleGroup,
    formats: makeActivityFormats("es"),
  },
};
