# EkklesiaIO brand guide

EkklesiaIO helps church staff see how every person and small group is doing. The brand is calm,
trustworthy and warm: navy for steadiness, one touch of gold for the cross, warm paper instead of
stark white, and a serif that reads like a letter from the church office.

This guide is how to use the brand on every surface: the staff app, the landing page, social posts
and transactional emails. It moved here from the EkklesiaIO Design System on claude.ai, so it can be
read and changed in the repo like any other doc.

- **Values** (colors, fonts, type sizes, radii, shadows, named sizes) live in
  `packages/ui/tokens/` and nowhere else. This guide names tokens; it never restates a value that a
  token holds, except where a surface can't read tokens (email).
- **How tokens are built and synced** is in [`README.md`](README.md).
- **What they look like** is in Storybook: *Foundations / Tokens & Colours*, *Typography* (with the
  *Type Scale* story) and *Spacing & Sizes* (`pnpm design`).

Every surface starts from **Brand foundation**, then uses the layer for that surface:

| Layer | Use it for | Built from |
| --- | --- | --- |
| [Brand foundation](#brand-foundation) | Everything | Brand colors, neutrals, type families, radii, focus, logo |
| [Product UI](#product-ui-staff-app) | Staff app screens, dialogs, shell | Semantic tokens (HeroUI names), light and dark, app type sizes |
| [Marketing](#marketing-landing-and-social) | Landing page, waitlist, social posts | Marketing type sizes, paper and white bands, real screenshots |
| [Transactional email](#transactional-email) | auth-server emails | Email type sizes, literal hex values |

## Brand foundation

### Color

- The identity is **`navy-900` + `gold-500` on `paper`**. Navy carries text, headings and primary
  actions. Gold is a spark (the cross, "IO", focus, one CTA on navy), never a fill for large areas
  on light grounds.
- **Gold never carries text on a light ground.** Gold-colored words on `paper` or `white` use
  `gold-800` (the `eyebrow` color); on gold tints use `gold-900`. On navy use `gold-500` or
  `gold-300`.
- Body copy is `ink` on `paper`, `white` and `navy-50`; secondary text is `ink-muted`. `ink-faint` is
  decoration only.
- On navy grounds (`navy-900`, `navy-950`) text is `white` for headings, `on-dark` for body and
  `muted-on-dark` for secondary.
- **Status is never color alone:** always a dot or an icon plus a word (`StatusBadge`). Success
  (`success-50/700/800`, `success-on-dark`) and danger (`danger-50/700`, `danger-on-dark`) are named
  by role and also differ in lightness, so they never rely on hue alone.
- Check contrast in both themes when a color changes: text 4.5:1, borders, focus and icons 3:1.

### Type

- Two families: **Newsreader** (`font-display`) for titles and testimonies, **Figtree**
  (`font-sans`) for UI and body. The wordmark is Newsreader SemiBold 600 (`font-logo`).
- Display titles use weight 500 with slight negative tracking (-0.01em to -0.02em) and
  `text-wrap: balance`. An italic Newsreader word at weight 400 is the one allowed flourish in a
  headline.
- Tables and figures use `tabular-nums`.
- Sizes are the `text.*` tokens below. A `text-<name>` utility sets size, line height and, where
  the token has them, tracking and weight. It doesn't set the family, italic or case: add
  `font-display`, `italic` or `uppercase` yourself, as the table says.

| Token | Family | Use |
| --- | --- | --- |
| `display-xl` | Newsreader 500 | Landing hero h1 (fluid 44 → 80px) |
| `display-lg` | Newsreader 500 | A large headline on a navy band (fluid 36 → 60px). Not used on the landing since the Dec 2026 redesign |
| `display-md` | Newsreader 500 | Landing section h2 (fluid 34 → 54px) |
| `display-sm` | Newsreader 500 | Quotes, mission and vision statements, landing callout headings (fluid 24 → 30px) |
| `lead` | Figtree | Hero subhead, within `max-w-measure` (fluid 17 → 20px) |
| `feature-title` | Figtree 700 | Landing feature and step titles (h3), in `heading` |
| `body-lg` | Figtree | Landing body copy |
| `nav` | Figtree 500 | Landing header links |
| `card-title` | Newsreader 500 | App card and dialog titles |
| `testimony` | Newsreader italic | Testimonies and prayer requests: they read like a letter (the `testimony()` primitive) |
| `body` | Figtree | App body text |
| `body-sm` | Figtree | Tables, menu items, field values |
| `label` | Figtree 600 | Field labels and small headings |
| `badge` | Figtree 600 | Status badges |
| `overline` | Figtree 600, uppercase | Eyebrows, in the `eyebrow` color. Callout labels use 0.06em tracking at 700 |
| `email-title`, `email-body`, `email-note` | see [Transactional email](#transactional-email) | Email only |

Page titles are the `title()` primitive (`StaffAppPageHeader`'s h1): Newsreader 500, 30px, 38px
from `sm`. The design system drew them at 34px; the app is the reference.

Most app components still write these sizes as literals (`text-[13px]`, `text-[15px]`). Use the
tokens in new code. Inside `tv()` or `cn()`, tailwind-merge doesn't know `text-label` and friends
are sizes and may treat them as colors, so don't combine one with a `text-<color>` class in the same
merged string without checking the output.

### Shape, space and focus

- Radii: `rounded-control` (10px) for buttons, inputs and nav items; `rounded-tile` (12px) for tiles
  and callouts; `rounded-card` (16px) for cards and menus; `rounded-panel` (18px) for big panels
  and callout blocks; `rounded-full` for badges and avatars.
- Focus is always `--shadow-focus`: a 2px gap in the background color, then a 2px ring in `focus`
  (`gold-800` in light, because plain `gold-500` is about 1.7:1 on paper; `gold-500` in dark). Never
  remove it.
- Lay out with flex and grid gaps from Tailwind's 4px spacing scale. The design system's `space-*`
  names map onto it as `space-N` → `*-{N/4}` (`space-16` is `p-4`, `space-120` is `p-30`); the
  *Spacing & Sizes* story lists each step and where it's used.
- Named sizes: `h-control` (40px) for app buttons and inputs, `h-cta` (52px) for landing CTA
  inputs and buttons, and `min-h-touch` (44px): no touch target is smaller.
- Borders before shadows. `shadow-float` is only for things that float: menus and popovers. The
  landing's screenshot frames have their own soft drop shadow (see Marketing).

### Logo

- The mark is a church roof over three people with a gold cross. Use the mark on light grounds,
  the reversed mark on navy, and the app icon (navy tile, 22% corner radius) for avatars and the
  social profile picture.
- The wordmark reads **EkklesiaIO**, set as live text in Newsreader SemiBold 600 with -0.017em
  tracking: "Ekklesia" in `navy-900` (`white` on navy), "IO" in `gold-800` on light grounds and
  `gold-500` on navy. Don't draw it as an image on a page: `<img>` and email clients can't load
  Newsreader and fall back to Georgia.
- **Lockup:** the mark sits on the text baseline, its roof at the cap height and the cross tip at
  the ascenders, so mark and letters read as one line. Geometry: drawing box `46 28 354 54`, mark at
  `translate(31.25 27.75)` in its 0–80 box, wordmark at x 105, baseline y 77, size 58,
  letter-spacing -1. Scale the whole box: wordmark px ÷ 58.
- In the app use `EkklesiaioLogo` (`packages/ui/components/brand/ekklesiaio-logo.tsx`, tones
  `on-light`, `on-dark`, `auto`, `quiet-on-dark`) or `EkklesiaioMark`. As files (exports, tools that
  want a logo file) use the landing repo's `public/brand/logo-horizontal.svg` and
  `logo-horizontal-on-dark.svg`.
- Installable-app icons and favicons: `any`, `maskable` and `monochrome` manifest icons, the iOS
  touch icon, and two small cuts of the mark for 16px and 24–48px. Below 48px always use a small
  cut, never the full mark. The SVG masters are in [`brand/icons/`](brand/icons/); the app ships
  the PNGs in `apps/members/public/icons/` and `apps/members/app/`.
- A church's own logo never replaces ours. It leads at the top of the rail (`ChurchContextCard`),
  while the EkklesiaIO logo signs quietly at the foot.

## Product UI (staff app)

- Built on **HeroUI v3**. Semantic tokens use HeroUI's variable names (`background`,
  `foreground`, `surface`, `muted`, `accent`, `focus`, `border`, `field-border`, `success`,
  `danger` and their pairs) plus ours (`heading`, `eyebrow`, `link`, `subtle`, `rail`, `segment*`,
  `focus-row`, `overlay-border`, the `*-solid` chart fills). Each has a `$description` in
  `packages/ui/tokens/themes/*.json`.
- Style app UI through the semantic tokens, never the brand scales, so light and dark both work.
  Raw brand colors only where the look is the same in both themes (the rail).
- **Light:** paper background, white surfaces, navy accent. **Dark:** `navy-950` background,
  `navy-900` surfaces and inputs, **gold accent with navy text on it** (`accent-foreground`).
- The rail is `navy-900` in light and a step below the page in dark, so it recedes. The church card
  leads at the top; the EkklesiaIO logo signs quietly at the foot. Active item: `navy-800` fill,
  white text, gold icon. Inactive: `on-dark` text, `muted-on-dark` icon. Active sub-item: gold tint
  with `gold-300` text.
- Titles: `title()` for page and card titles, in `heading`. UI text: `body` and `body-sm` in
  `foreground`. Labels: `label`.
- Testimonies and prayer requests use `testimony()`.
- Controls are `h-control` with `rounded-control`.
- Side panels (the report conversation panel) slide in from the right in 240ms
  `cubic-bezier(0.22, 1, 0.36, 1)` and out in 180ms `ease-in`; the row that opened the panel stays
  marked with `focus-row`.
- Icons: Heroicons outline, 1.5–1.8 stroke, 18–20px, in `muted` (or `accent` when active).
- Every screen is designed and checked in light and dark.

## Marketing (landing and social)

What shipped with the landing redesign (Dec 18, 2026; `docs/specs/landing-redesign.md` in the
workspace holds the why). The landing repo's `docs/DESIGN.md` §4 describes the page section by
section; this is the brand rule behind it.

- **It reads like a letter from a church, not a SaaS template.** People first: the founder's
  signed letter, a leader's words with his name and photo, real screens. No eyebrows or pills
  above headings, no icon tiles, no floating mockups, no stat bands.
- **Bands:** `paper` sections alternate with `surface` (white) bands that have `line` top and
  bottom borders. One `navy-900` band, the closing form, and a `navy-950` footer. `navy-50` is for
  panels inside a section (`rounded-panel`), not for whole bands.
- Content sits in a 1200px container. Section padding is fluid, `clamp(48px, 9vw, 120px)` top and
  bottom, 24px at the sides.
- **Headings:** `display-xl` (hero h1), `display-md` (every section h2, the navy closing band's
  too), `display-sm` (quotes and
  callout headings), all Newsreader 500. The hero's italic tail (`<em>`, Newsreader italic 400) is
  the page's only italic; quotes are upright. Subheads are `lead`. Body copy is Figtree, 17–19px.
- **The hero** opens with one plain line in `ink-muted` saying where it comes from (the church),
  then the h1, the lead, the three report steps as a numbered list, and the waitlist form as its
  own block, with a phone screen beside it.
- **Quotes** and the letter's key line get a 3px `gold-500` left rule, set in `display-sm`. The
  person's name is Figtree 600 in navy, their role in `ink-muted`, with a small round portrait
  (48–64px) beside the name, never a large one. Real people only, each with written permission.
- **Gold** marks things, never fills them: the quote rules, 12px bullets in lists, weekday labels
  (`gold-800`, Newsreader), and the gold CTA on navy.
- **Product images are real screenshots** of the staff app with seed data, never drawn mockups:
  phones in a `navy-900` frame (10px border, 44px radius), desktops in a `rounded-card` frame with
  a `line-strong` border. Each frame has a soft drop shadow and a caption under it: *Datos de
  ejemplo* / *Example data*.
- **Lists of steps or items** are rows divided by `line` borders, not cards.
- The sticky header uses a translucent paper scrim with an 8px backdrop blur and a `line` bottom
  border. Its section links show from 1024px.
- The primary CTA is navy on light grounds and **gold with navy text on navy bands**, `h-cta` high.
  The join phrase is the same on the header CTA, both form buttons and the confirmation email's
  subject; each form's label is its own prompt.
- Things not built yet are labelled (*Próximamente*, *Planeado*), in `gold-800` text, never shown
  as if they exist.
- Phones get a shorter page: blocks that repeat a point are hidden below 768px, to keep each
  language at about 9.5 phone screens.
- Copy ships in English and Spanish. Every page and post has a language toggle (EN/ES) or a
  separate Spanish variant; each label is written in its own language.
- Social assets use the same palette: navy grounds with the reversed mark, Newsreader headlines,
  one gold accent. The profile picture, covers and launch posts are in
  [`brand/social/`](brand/social/), SVG masters with the PNGs to upload.

## Transactional email

- The source of truth is the React Email code in `auth-server/src/emails/`; design previews are
  only previews.
- Layout: `paper` page, a 560px column (`measure`), the text wordmark above a white card (1px
  `line` border, `radius-card`, 32px top and bottom, 28px sides).
- Eyebrow in `gold-800`; title in `email-title` (Newsreader 500, 30/36px) in navy; body in
  `email-body` (16/26px) in `ink`; a navy button (10px radius, 15px × 24px padding, white 16px
  bold); fallback link 13px in `ink-muted`; a rule; the ignore note in `email-note` (14/22px) in
  `ink-muted`.
- Email clients can't read CSS variables: copy literal hex values from the tokens, and update them
  by hand in `auth-server/src/emails/shared/` after a color change.
- The logo is the HTML text wordmark "EkklesiaIO" (Newsreader 600, 24px; "Ekklesia" `navy-900`,
  "IO" `gold-800`), never an SVG image. The footer reads "Sent by EkklesiaIO." / "Enviado por
  EkklesiaIO."
- Each template holds English and Spanish copy.

## Voice

- Write for church staff and pastors: plain, warm and respectful. Name people and groups, not
  record ids.
- Sentence case for titles and buttons. Buttons say what happens: "Send invite", "Cancel invite",
  "Approve".
- No emoji in UI or marketing copy.
- Spanish uses *tú* and *grupo pequeño* (not *célula*).
- Use placeholders like [CONTACT EMAIL] for facts we don't have yet; never invent numbers.
