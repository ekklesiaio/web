# Design previews: Storybook (`apps/design`) + Chromatic

Implementation spec for replacing the Claude Design canvas with **Storybook in the `web` workspace** (`apps/design`), published per pull request to **Chromatic** for visual review and approval.

- **Stage 1.1:** `apps/design` (`@ekklesiaio/design`) with `@storybook/nextjs-vite`, decorators & toolbar globals (rule 5), foundations pages (tokens, colours, typography, icons), and colocated stories for shared shell and display components in `packages/ui`.
- **Stage 1.2:** Chromatic configuration (default `mobileEs` + `desktopEs` modes, opt-in mode helpers), `.github/workflows/chromatic.yml` with TurboSnap, and CI updates (`ci-members.yml`).
- **Stage 1.3:** `apps/design/AGENTS.md`, `docs/design/HANDOFF-TEMPLATE.md` update, typed domain fixtures in `apps/design/fixtures/`, colocated stories for `apps/members`'s main presentational components (cards, rows, dialogs, forms), and the `design-canvas` drawn-but-unbuilt inventory (rule 12).

**Decided:** Rules 1–14 and Contracts in `docs/specs/design-previews.md`.

**Depends on the API:** nothing new.

Work through it **stage by stage**, one reviewable commit per stage, on the **`feature/design-previews`** branch.

## Progress (handoff log)

| Stage | Status | Commit |
| --- | --- | --- |
| 1.1 `apps/design` + Foundations + `packages/ui` stories | ✅ | `4f42673` |
| 1.2 Chromatic workflow, TurboSnap, snapshot budget & CI | ✅ | `111cc7e` |
| 1.3 `apps/design/AGENTS.md`, `HANDOFF-TEMPLATE.md`, fixtures, members stories & canvas inventory | ✅ | `ec9a6f7` |
| 1.4 Design review & browser check fixes | ✅ | `95f504f`, `00c07ee` |
| 1.5 PR #152 bot review fixes | ✅ | `f9d63e3` |

### Browser checks

Verified locally (`http://127.0.0.1:6006/`, fixture-driven Storybook) via `browser-verifier` on `feature/design-previews`:

| Check | Viewports | Result | Notes |
| --- | --- | --- | --- |
| 1. Manager & Accessibility panel | 1440 | PASS | Sidebar (`UI`, `Members`, `Foundations`), toolbar (`Locale`, `Theme`, `Session`), and Accessibility tab (`Violations 0`, `Passes 29`, `Inconclusive 1`) loaded cleanly |
| 2. Foundations (`Tokens & Colours`, `Typography`, `Icons`) | 1440 | PASS | Brand CSS vars (`--color-navy-900: #0B2341`, `--background: #FBFAF7`, `--foreground: #33445A`), fonts (`Figtree`, `Inter`, `Newsreader`), and 15/15 24×24 SVG icons rendered |
| 3. `packages/ui` stories & Toolbar globals | 1440, 1024, 390 | PASS | `es`/`en` switched cleanly; `theme=dark` set `html.dark` / `data-theme="dark"` / `rgb(8, 26, 49)` and synced `Topbar` account menu via `next-themes-shim.tsx`; session nav items updated per permissions (`elder` 15, `smallGroupLeader` 10, `assimilationLeader` 2, `admin` 15); zero horizontal overflow; `DataTable`, `ConfirmDialog`, `NotificationBell` clean |
| 4. `apps/members` stories | 1440, 390 | PASS | `MemberCardSummary`, `ReactivateMemberDialog`, `MemberForm`, `ForgotPasswordForm` rendered cleanly with zero overflow, dot+word status badges, and zero backend/auth requests |
| 5. Console & Network | All | PASS | 0 console errors; all requests 200/304 (no `/favicon.ico` 404 or 4xx/5xx) |

- **Console errors:** none
- **Failed requests:** none
- **Not checked:** none

Re-verified after `f9d63e3` (PR #152 bot review fixes): `docker build -f apps/members/Dockerfile -t web:dev .` + `pnpm smoke web:dev` passed (`/api/health`, static CSS, `/_next/image`), and `browser-verifier` spot-checked self-hosted `@fontsource-variable/*` fonts (`Figtree Variable`, `Newsreader Variable`, `Inter Variable`, 0 CDN requests), `ChurchBlockedView` (`es`/`en`), Spanish notification fixtures, `AppShell` (`light`/`dark`), and `MemberForm` with 0 console errors and 0 failed requests.

### Chromatic setup & weekly snapshot budget check (Rule 9)

- **Secret:** `CHROMATIC_PROJECT_TOKEN` must be added to `ekklesiaio/web` GitHub repository secrets before the first workflow run.
- **First baseline (Rule 11):** Once `CHROMATIC_PROJECT_TOKEN` is configured and Stage 1.2 merges to `main`, `autoAcceptChanges: main` establishes the initial baseline across `mobileEs` (390×844, light, `es`) and `desktopEs` (1440×900, light, `es`).
- **Weekly snapshot usage check (free tier: 5,000 snapshots/month):**
  - Check Chromatic billing/usage weekly after PR merges.
  - Default modes per story: 2 snapshots (`mobileEs` + `desktopEs`).
  - Opt-in modes (`dark`, `en`, `tablet1024`) are used only on stories whose layout or contrast changes across those modes.
  - If monthly usage approaches 5,000 snapshots, drop the default to `mobileEs` (390px) only.

| Week | Snapshots used | Notes |
| --- | --- | --- |
| _Pending first Chromatic run_ | — | Configure `CHROMATIC_PROJECT_TOKEN` in repo settings |

### Decisions and deviations

- `@storybook/addon-essentials` is built into Storybook 11 core, so `apps/design` installs `@storybook/nextjs-vite`, `@storybook/addon-a11y`, and `@storybook/addon-docs`.
- Added `esbuild: true` to `pnpm-workspace.yaml` `allowBuilds` for Vite / `@storybook/nextjs-vite`, and `minimumReleaseAgeExclude: [chromatic@19.0.0]` for `chromatic@19.0.0`.
- Excluded `**/*.stories.ts` and `**/*.stories.tsx` from `packages/ui/tsconfig.json` and `apps/members/tsconfig.json`, removed Storybook `devDependencies` from both packages, and added story globs to `apps/design/tsconfig.json` `include` so `apps/members/Dockerfile` never installs Storybook or touches `apps/design` while `pnpm --filter @ekklesiaio/design exec tsc --noEmit` still type-checks every story and fixture.
- Added `stubServerActionsPlugin()` in `apps/design/.storybook/main.ts` (`viteFinal`) to stub `"use server"` modules into browser-safe async stubs so no server-only code (`getChurchContext`, `headers()`, `server-only`) is bundled into Storybook.
- Self-hosted brand fonts (`@fontsource-variable/figtree`, `@fontsource-variable/newsreader`, `@fontsource-variable/inter`) in `apps/design` and deduplicated `preview.css` by importing `../../members/styles/globals.css`.
- Split `ChurchBlocked` (`packages/ui/components/church-blocked.tsx`) to also export presentational `ChurchBlockedView` (exported from `packages/ui/shell.ts`) for `church-blocked.stories.tsx`.
- Added a Storybook-only `next-themes` React 19 shim (`apps/design/.storybook/next-themes-shim.tsx`, aliased in `.storybook/main.ts` `viteFinal`) so `ThemeProvider` syncs `document.documentElement` without rendering an inline `<script>` tag during client-only Storybook rendering, and added `<link rel="icon" href="data:," />` in `preview-head.html` to prevent `/favicon.ico` 404s.

## Stage 1.1: `apps/design` + Foundations + `packages/ui` stories

- [x] `web/apps/design` (`@ekklesiaio/design`) with `@storybook/nextjs-vite`, `tsconfig.json`, `eslint.config.mjs`, `package.json`.
- [x] Root `web/package.json` scripts: `design` (port 6006) and `design:build`.
- [x] `web/pnpm-workspace.yaml` `allowBuilds` checked for any required native build scripts.
- [x] `.storybook/main.ts` with story globs, addons (`@storybook/addon-a11y`, `@storybook/addon-themes`, `@storybook/addon-docs`), Vite aliases (`@/*`, `@ui/*`), Tailwind v4.
- [x] `.storybook/preview.tsx`, `preview.css`, `preview-head.html` with real tokens (`brand.css`, `theme.css`), fonts (`Figtree`, `Newsreader`, `Inter`), providers (`I18nProvider`, `ThemeProvider`, `NextIntlClientProvider`, `QueryClientProvider`, `UserProvider`), toolbar globals (`locale`, `theme`, `viewport`, `session`), and `a11y.test: 'todo'`.
- [x] Foundations pages in `apps/design/foundations/` (Tokens & Colours, Typography, Icons).
- [x] Colocated stories in `packages/ui/components/` (shell, brand, display, notifications).
- [x] `packages/ui/eslint.config.mjs` and `apps/members/eslint.config.mjs` disable `react/jsx-no-literals` for `**/*.stories.tsx`.

## Stage 1.2: Chromatic workflow, TurboSnap, snapshot budget & CI

- [x] Chromatic modes in `apps/design/.storybook/preview.tsx` (`mobileEs`, `desktopEs` defaults + opt-in helpers) and `chromatic` devDependency.
- [x] `web/.github/workflows/chromatic.yml` with `fetch-depth: 0`, `onlyChanged: true`, `exitZeroOnChanges: true`, `autoAcceptChanges: main`.
- [x] `web/.github/workflows/ci-members.yml` updated to type-check and lint `@ekklesiaio/design` and run `pnpm design:build`.

## Stage 1.3: `apps/design/AGENTS.md`, `HANDOFF-TEMPLATE.md`, fixtures, members stories & canvas inventory

- [x] `web/apps/design/AGENTS.md` documenting rules 1–10.
- [x] `web/docs/design/HANDOFF-TEMPLATE.md` updated for Storybook proposals + Chromatic.
- [x] Typed fixtures in `web/apps/design/fixtures/` (`sessions.ts`, `churches.ts`, `members.ts`, `guests.ts`, `groups.ts`, `reports.ts`).
- [x] Colocated stories in `apps/members/components/` and `apps/members/app/` for main presentational components (cards, rows, dialogs, forms).
- [x] Drawn-but-unbuilt inventory from `design-canvas/project/canvas.json` recorded below.

### Canvas inventory (Rule 12)

Compared all 18 pages (503 boards) in `design-canvas/project/canvas.json` against `packages/ui` and `apps/members/app/`:

- **Implemented in app / UI:** Foundations (`apps/design/foundations/`), Shell components (`packages/ui`), Auth & emails (`(auth)/*`), Dashboard & Insights (`/`, `/dashboard/*`), Members (`/members/*`), Small groups (`/groups/*`), Small group reports (`/groups/reports/*`), Member ↔ User linking (`/users/[id]`), My profile (`/users/me`), Report conversations (`/conversations`), Guests (`/guests/*`), Tagging people (`components/report-timeline/`), Report auto-save (`/groups/reports/[id]/edit`), Care (`/care/*`, `/care-log/[id]`), Notifications (`/notifications`, `NotificationBell`, push settings), Prayer requests (`/prayer/*`), Multi-tenancy (`ChurchContextCard`, `/needs-role`, `/users`).
- **Drawn-but-unbuilt:** None — all 18 canvas pages have been implemented in `apps/members` and `packages/ui`. The next unbuilt design (`guests-zone.md`'s product switcher and Guests zone sidebar, Rule 13) will be authored directly as a Storybook proposal under `apps/design/proposals/guests-zone/`.

## Not in this spec

- Interaction tests in stories (Storybook's Vitest addon).
- Failing CI on accessibility violations (`a11y.test: 'error'`) once existing backlog is fixed.
