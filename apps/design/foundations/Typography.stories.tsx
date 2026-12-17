import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  subtitle,
  textLink,
  title,
} from "@ekklesiaio/ui/components/primitives";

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
