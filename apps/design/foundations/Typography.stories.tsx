import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  subtitle,
  textLink,
  title,
} from "@ekklesiaio/ui/components/primitives";
import brand from "@ekklesiaio/ui/tokens/brand.json";

type TextToken = {
  name: string;
  description?: string;
  value: {
    fontSize: string;
    lineHeight?: string;
    letterSpacing?: string;
    fontWeight?: number;
  };
};

// One literal class per token: Tailwind only generates a utility (and its --text-* variables)
// for class names it can read in the source, so `text-${name}` would render unstyled. A
// text-* utility sets size, line height, tracking and weight; the family, italic and case are
// the caller's, as in docs/design/BRAND.md.
const SAMPLE_CLASS: Record<string, string> = {
  "display-xl": "text-display-xl font-display font-medium text-heading",
  "display-lg": "text-display-lg font-display font-medium text-heading",
  "display-md": "text-display-md font-display font-medium text-heading",
  "display-sm": "text-display-sm font-display text-heading",
  lead: "text-lead font-sans text-foreground",
  "feature-title": "text-feature-title font-sans text-heading",
  "body-lg": "text-body-lg font-sans text-foreground",
  nav: "text-nav font-sans text-foreground",
  "card-title": "text-card-title font-display text-heading",
  testimony: "text-testimony font-display italic text-foreground",
  body: "text-body font-sans text-foreground",
  "body-sm": "text-body-sm font-sans tabular-nums text-foreground",
  label: "text-label font-sans text-foreground",
  badge: "text-badge font-sans text-foreground",
  overline: "text-overline font-sans uppercase text-eyebrow",
  "email-title": "text-email-title font-display font-medium text-heading",
  "email-body": "text-email-body font-sans text-foreground",
  "email-note": "text-email-note font-sans text-muted",
};

const SAMPLES: Record<string, string> = {
  testimony:
    "\u201cThe group prayed with us every week while Dad was in hospital.\u201d",
  overline: "Small groups",
  badge: "Active",
  nav: "How it works",
};

function readTextTokens(): TextToken[] {
  return Object.entries(brand.text)
    .filter(([key]) => !key.startsWith("$"))
    .map(([name, node]) => {
      const token = node as {
        $value: TextToken["value"];
        $description?: string;
      };

      return { name, value: token.$value, description: token.$description };
    });
}

function TypeScaleView() {
  const tokens = readTextTokens();

  return (
    <div className="max-w-5xl space-y-4 p-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-heading">
          Type Scale
        </h2>
        <p className="text-sm text-muted">
          Every <code className="font-mono">text.*</code> token in{" "}
          <code className="font-mono">packages/ui/tokens/brand.json</code>,
          rendered from its generated{" "}
          <code className="font-mono">--text-*</code> variables. Use it as{" "}
          <code className="font-mono">text-&lt;name&gt;</code> plus the font
          family; usage rules are in{" "}
          <code className="font-mono">docs/design/BRAND.md</code>.
        </p>
      </div>
      <div className="divide-y divide-border rounded-card border border-border bg-surface">
        {tokens.map((token) => (
          <div
            key={token.name}
            className="grid gap-3 p-4 md:grid-cols-[220px_1fr]"
          >
            <div className="space-y-1">
              <div className="font-mono text-xs font-semibold text-foreground">
                text-{token.name}
              </div>
              <div className="font-mono text-xs text-muted">
                {[
                  token.value.fontSize,
                  token.value.lineHeight,
                  token.value.letterSpacing,
                  token.value.fontWeight,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
              {token.description ? (
                <p className="text-xs text-subtle">{token.description}</p>
              ) : null}
            </div>
            <p
              className={`${SAMPLE_CLASS[token.name] ?? `font-sans text-danger`} min-w-0 break-words`}
            >
              {SAMPLES[token.name] ?? "Every person known and cared for"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TypographyView() {
  return (
    <div className="max-w-3xl space-y-10 p-6">
      <section className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-eyebrow">
          Brand Type Pair
        </div>
        <div className="space-y-6 rounded-card border border-border bg-surface p-6">
          <div className="space-y-1">
            <div className="font-mono text-xs text-muted">
              font-display · Newsreader
            </div>
            <p className="font-display text-3xl font-semibold text-heading">
              Shepherding every person with clarity and care.
            </p>
            <p className="font-display text-xl italic text-muted">
              Italic display voice for editorial emphasis.
            </p>
          </div>
          <div className="space-y-1 border-t border-border pt-4">
            <div className="font-mono text-xs text-muted">
              font-sans · Figtree
            </div>
            <p className="font-sans text-base text-foreground">
              Body copy, table cells, navigation items, and form controls use
              Figtree across English and Spanish.
            </p>
          </div>
          <div className="space-y-1 border-t border-border pt-4">
            <div className="font-mono text-xs text-muted">
              font-logo · Newsreader SemiBold (600), wordmark only
            </div>
            <p className="font-logo text-2xl font-semibold text-heading">
              Ekklesia<span className="text-eyebrow">IO</span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-eyebrow">
          Primitives (title / subtitle / textLink)
        </div>
        <div className="space-y-5 rounded-card border border-border bg-surface p-6">
          <div className="space-y-1">
            <div className="font-mono text-xs text-muted">
              title({`{ size: "lg" }`})
            </div>
            <h1 className={title({ size: "lg" })}>Large Display Heading</h1>
          </div>
          <div className="space-y-1">
            <div className="font-mono text-xs text-muted">
              title({`{ size: "md" }`})
            </div>
            <h2 className={title({ size: "md" })}>Medium Section Heading</h2>
          </div>
          <div className="space-y-1">
            <div className="font-mono text-xs text-muted">
              title({`{ size: "sm" }`})
            </div>
            <h3 className={title({ size: "sm" })}>Small Card Heading</h3>
          </div>
          <div className="space-y-1 border-t border-border pt-4">
            <div className="font-mono text-xs text-muted">subtitle()</div>
            <p className={subtitle()}>
              Supporting description text with balanced measure and muted
              contrast.
            </p>
          </div>
          <div className="space-y-1 border-t border-border pt-4">
            <div className="font-mono text-xs text-muted">textLink()</div>
            <div>
              <a className={textLink()} href="#typography-link-preview">
                View member profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Foundations/Typography",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Overview: StoryObj = {
  render: () => <TypographyView />,
};

export const TypeScale: StoryObj = {
  render: () => <TypeScaleView />,
};
