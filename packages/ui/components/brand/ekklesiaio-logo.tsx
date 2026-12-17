import clsx from "clsx";

/**
 * "on-dark": white figure for navy backgrounds (sidebar, sign-in brand panel).
 * "on-light": navy figure for paper/white backgrounds.
 * "auto": follows the theme (navy in light, white in dark). The mark is the one
 * place a `dark:` switch is allowed, because it isn't page content.
 * "quiet-on-dark": muted figure on navy, for the rail's foot, where EkklesiaIO
 * signs rather than leads ("IO" stays gold).
 */
export type BrandTone = "on-dark" | "on-light" | "auto" | "quiet-on-dark";

const toneClass: Record<BrandTone, string> = {
  "on-dark": "text-white",
  "on-light": "text-navy-900",
  auto: "text-navy-900 dark:text-white",
  // A signature, not a header: the rail's foot, where the church leads.
  "quiet-on-dark": "text-muted-on-dark",
};

// The wordmark's "IO": deep gold on light grounds (gold never carries text on a light
// ground), bright gold on navy. As on the landing page (`landing/src/components/logo.tsx`).
const accentClass: Record<BrandTone, string> = {
  "on-dark": "fill-gold-500",
  "on-light": "fill-gold-800",
  auto: "fill-gold-800 dark:fill-gold-500",
  "quiet-on-dark": "fill-gold-500",
};

/**
 * The mark's shapes in its 0–80 drawing box (from `landing/public/brand/icon.svg`):
 * church outline, gold cross, three people. The figure is `currentColor`, so a tone
 * is just a text-color class; the cross is always gold.
 */
const MarkShapes = () => (
  <>
    <path
      d="M22 42V27c0-4 2-7 5-9l13-9 13 9c3 2 5 5 5 9v15"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5.5"
    />
    <path
      className="stroke-gold-500"
      d="M40 7v16M34 15h12"
      fill="none"
      strokeLinecap="round"
      strokeWidth="5.5"
    />
    <circle cx="40" cy="30" fill="currentColor" r="4.2" />
    <circle cx="29" cy="32" fill="currentColor" r="3.2" />
    <circle cx="51" cy="32" fill="currentColor" r="3.2" />
    <path d="M32 48c0-7 3.3-11 8-11s8 4 8 11" fill="currentColor" />
    <path
      d="M23 47c0-5 2.3-8 6-8 2.2 0 3.8 1.1 4.8 3.1"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="4.5"
    />
    <path
      d="M57 47c0-5-2.3-8-6-8-2.2 0-3.8 1.1-4.8 3.1"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="4.5"
    />
  </>
);

type EkklesiaioMarkProps = {
  size?: number;
  tone?: BrandTone;
  className?: string;
};

/**
 * The EkklesiaIO mark alone, without the icon's navy background tile.
 * Decorative: pair it with visible or aria text.
 *
 * The viewBox is cropped to the drawing itself (strokes included), so `size`
 * is the size you see.
 */
export const EkklesiaioMark = ({
  size = 32,
  tone = "auto",
  className,
}: EkklesiaioMarkProps) => (
  <svg
    aria-hidden="true"
    className={clsx("shrink-0", toneClass[tone], className)}
    focusable="false"
    height={size}
    viewBox="17 4 46 46"
    width={size}
  >
    <MarkShapes />
  </svg>
);

type EkklesiaioLogoProps = {
  /** Wordmark font size in px; the whole lockup scales from it. */
  size?: number;
  tone?: BrandTone;
  className?: string;
};

// The lockup's drawing box, the same as `landing/public/brand/logo-horizontal.svg`:
// the wordmark is set at 58 units, so `size` (px) / 58 is the scale.
const LOCKUP = { x: 46, y: 28, width: 354, height: 54, fontSize: 58 } as const;

/**
 * Mark + "EkklesiaIO" wordmark, the same lockup as the landing page's
 * `public/brand/logo-horizontal.svg` and `src/components/logo.tsx`.
 *
 * The mark is drawn at scale 1 with its bottom on the text baseline, its roof at the
 * cap height and the cross tip at the ascenders, so mark and letters read as one line.
 * The wordmark is live `<text>` in Newsreader SemiBold (`font-logo`, loaded by
 * config/fonts.ts), not an `<img>`, so it uses the page's font and stays crisp.
 * The whole thing is one image named "EkklesiaIO" for assistive tech.
 */
export const EkklesiaioLogo = ({
  size = 24,
  tone = "auto",
  className,
}: EkklesiaioLogoProps) => {
  const scale = size / LOCKUP.fontSize;

  return (
    <svg
      aria-label="EkklesiaIO"
      className={clsx("shrink-0", toneClass[tone], className)}
      focusable="false"
      height={Math.round(LOCKUP.height * scale * 10) / 10}
      role="img"
      viewBox={`${LOCKUP.x} ${LOCKUP.y} ${LOCKUP.width} ${LOCKUP.height}`}
      width={Math.round(LOCKUP.width * scale * 10) / 10}
    >
      <g transform="translate(31.25 27.75)">
        <MarkShapes />
      </g>
      <text
        aria-hidden="true"
        className="font-logo font-semibold"
        fontSize={LOCKUP.fontSize}
        letterSpacing="-1"
        x="105"
        y="77"
      >
        <tspan fill="currentColor">Ekklesia</tspan>
        <tspan className={accentClass[tone]}>IO</tspan>
      </text>
    </svg>
  );
};
