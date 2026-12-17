import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import brand from "@ekklesiaio/ui/tokens/brand.json";

type SizeToken = { name: string; value: string; description?: string };

// The design system's space-* steps. They are Tailwind's own 4px scale (space-16 is p-4), so
// they are not tokens: this list only maps the names and says where each step is used.
const SPACE_STEPS: { px: number; usage: string }[] = [
  { px: 2, usage: "Gap between rail and menu items" },
  { px: 4, usage: "Badge vertical padding" },
  { px: 6, usage: "Label-to-field gap; badge dot gap" },
  { px: 8, usage: "Chip gaps; small stacks" },
  { px: 10, usage: "Button groups; logo-to-wordmark gap" },
  { px: 12, usage: "Default inline gap; rail item padding" },
  { px: 14, usage: "Form grid gap; list gaps" },
  { px: 16, usage: "Callout padding; smallest page gutter on phones" },
  { px: 20, usage: "Rail header padding" },
  { px: 24, usage: "Page gutter; app card padding" },
  { px: 28, usage: "Panel padding; email card side padding" },
  { px: 32, usage: "Email card top and bottom padding" },
  { px: 48, usage: "Gap between major page blocks" },
  { px: 64, usage: "Marketing section padding on phones" },
  {
    px: 120,
    usage: "Marketing section padding on desktop: clamp(64px, 9vw, 120px)",
  },
];

function readGroup(group: Record<string, unknown>): SizeToken[] {
  return Object.entries(group)
    .filter(([key]) => !key.startsWith("$"))
    .map(([name, node]) => {
      const token = node as { $value: string; $description?: string };

      return { name, value: token.$value, description: token.$description };
    });
}

function SizeRow({
  label,
  value,
  description,
  width,
}: {
  label: string;
  value: string;
  description?: string;
  width: string;
}) {
  return (
    <div className="grid items-center gap-3 p-3 md:grid-cols-[180px_1fr]">
      <div className="space-y-0.5">
        <div className="font-mono text-xs font-semibold text-foreground">
          {label}
        </div>
        <div className="font-mono text-xs text-muted">{value}</div>
      </div>
      <div className="min-w-0 space-y-1">
        <div
          className="h-3 max-w-full rounded-sm bg-accent"
          style={{ width }}
        />
        {description ? (
          <p className="text-xs text-subtle">{description}</p>
        ) : null}
      </div>
    </div>
  );
}

function SpacingView() {
  const named = readGroup(brand.spacing as Record<string, unknown>);
  const containers = readGroup(brand.container as Record<string, unknown>);

  return (
    <div className="max-w-5xl space-y-10 p-6">
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-heading">
            Spacing Steps
          </h2>
          <p className="text-sm text-muted">
            Lay out with gaps from these steps. They are Tailwind&apos;s 4px
            scale, so the design system&apos;s{" "}
            <code className="font-mono">space-16</code> is{" "}
            <code className="font-mono">p-4</code> /{" "}
            <code className="font-mono">gap-4</code>.
          </p>
        </div>
        <div className="divide-y divide-border rounded-card border border-border bg-surface">
          {SPACE_STEPS.map((step) => (
            <SizeRow
              key={step.px}
              description={step.usage}
              label={`space-${step.px} \u2192 *-${step.px / 4}`}
              value={`${step.px}px`}
              width={`${step.px}px`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-heading">
            Named Sizes
          </h2>
          <p className="text-sm text-muted">
            <code className="font-mono">spacing.*</code> tokens: use them as{" "}
            <code className="font-mono">h-control</code>,{" "}
            <code className="font-mono">min-h-touch</code>,{" "}
            <code className="font-mono">h-cta</code>.
          </p>
        </div>
        <div className="divide-y divide-border rounded-card border border-border bg-surface">
          {named.map((token) => (
            <SizeRow
              key={token.name}
              description={token.description}
              label={`--spacing-${token.name}`}
              value={token.value}
              width={`var(--spacing-${token.name})`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-heading">
            Max Widths
          </h2>
          <p className="text-sm text-muted">
            <code className="font-mono">container.*</code> tokens: use them as{" "}
            <code className="font-mono">max-w-marketing</code> and{" "}
            <code className="font-mono">max-w-measure</code>.
          </p>
        </div>
        <div className="divide-y divide-border rounded-card border border-border bg-surface">
          {containers.map((token) => (
            <SizeRow
              key={token.name}
              description={token.description}
              label={`--container-${token.name}`}
              value={token.value}
              width={`var(--container-${token.name})`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Foundations/Spacing & Sizes",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Overview: StoryObj = {
  render: () => <SpacingView />,
};
