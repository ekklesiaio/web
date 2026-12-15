import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { PhoneParts } from "@/app/(app)/members/_lib/phone-countries";

import { useState } from "react";

import { PhoneField } from "./phone-field";

function PhoneFieldPreview({ error }: { error?: string }) {
  const [value, setValue] = useState<PhoneParts>({
    country: "MX",
    number: "5512345678",
  });

  return (
    <div className="max-w-sm">
      <PhoneField
        error={error}
        hasOther={false}
        isDisabled={false}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}

const meta: Meta<typeof PhoneFieldPreview> = {
  title: "Members/Forms/PhoneField",
  component: PhoneFieldPreview,
};

export default meta;
type Story = StoryObj<typeof PhoneFieldPreview>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    error: "phoneInvalid",
  },
};
