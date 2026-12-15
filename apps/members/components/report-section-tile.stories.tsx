import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ReportSectionTile } from "./report-section-tile";

const meta: Meta<typeof ReportSectionTile> = {
  title: "Members/Badges/ReportSectionTile",
  component: ReportSectionTile,
};

export default meta;
type Story = StoryObj<typeof ReportSectionTile>;

export const AllSections: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <ReportSectionTile
        className="size-10 rounded-tile"
        iconClassName="size-5"
        section="prayer"
      />
      <ReportSectionTile
        className="size-10 rounded-tile"
        iconClassName="size-5"
        section="praise"
      />
      <ReportSectionTile
        className="size-10 rounded-tile"
        iconClassName="size-5"
        section="followUp"
      />
    </div>
  ),
};
