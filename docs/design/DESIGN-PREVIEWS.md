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
| 1.2 Chromatic workflow, TurboSnap, snapshot budget & CI | ✅ | (committed next) |
| 1.3 `apps/design/AGENTS.md`, `HANDOFF-TEMPLATE.md`, fixtures, members stories & canvas inventory | ⬜ | |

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

- `@storybook/addon-essentials` is built into Storybook 11 core, so `apps/design` installs `@storybook/nextjs-vite`, `@storybook/addon-a11y`, `@storybook/addon-themes`, and `@storybook/addon-docs`.
- `ChurchBlocked` (`packages/ui/components/church-blocked.tsx`) is an async Server Component using `next-intl/server`; `church-blocked.stories.tsx` renders its identical `EmptyState` layout using client `useTranslations("ChurchBlocked")`.
- Added `esbuild: true` to `pnpm-workspace.yaml` `allowBuilds` for Vite / `@storybook/nextjs-vite`.
- Added `@storybook/nextjs-vite` and `storybook` to `packages/ui/package.json` `devDependencies` so `packages/ui` type-checks colocated `*.stories.tsx` via `tsc --noEmit` without circular workspace dependencies.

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

- [ ] `web/apps/design/AGENTS.md` documenting rules 1–10.
- [ ] `web/docs/design/HANDOFF-TEMPLATE.md` updated for Storybook proposals + Chromatic.
- [ ] Typed fixtures in `web/apps/design/fixtures/` (`sessions.ts`, `churches.ts`, `members.ts`, `guests.ts`, `groups.ts`, `reports.ts`).
- [ ] Colocated stories in `apps/members/components/` and `apps/members/app/` for main presentational components (cards, rows, dialogs, forms).
- [ ] Drawn-but-unbuilt inventory from `design-canvas/project/canvas.json` recorded below.

## Not in this spec

- Interaction tests in stories (Storybook's Vitest addon).
- Failing CI on accessibility violations (`a11y.test: 'error'`) once existing backlog is fixed.
