# Web monorepo: `apps/members` + `packages/ui`

Implementation spec for turning `web/` into a pnpm workspace (`apps/members`, `packages/ui`) **with no visible change to the user**.

- **Stage 1.1:** `git mv` the existing app into `apps/members`, add the workspace root (`pnpm-workspace.yaml`, root `package.json`), update `apps/members/Dockerfile`, CI (`.github/workflows/ci-members.yml`), hooks, and docs paths.
- **Stage 1.2:** Extract shared shell, auth/session glue, env helpers, i18n setup + shell messages, design tokens + `tokens/build.mjs`, and shared display components into `packages/ui` (`@ekklesiaio/ui`).

**Decided:** Rules 1–11 and Contracts in `docs/specs/web-monorepo.md`, plus Rules 5 & 10 of `docs/specs/guests-zone.md` for what belongs in `packages/ui`.

**Depends on the API:** nothing new.

Work through it **stage by stage**, one reviewable commit per stage, on the **`feature/web-monorepo`** branch.

## Progress (handoff log)

| Stage | Status | Commit |
| --- | --- | --- |
| 1.1 Workspace root + move into `apps/members` | ✅ | `b403324` |
| 1.2 Extract `packages/ui` (`@ekklesiaio/ui`) | ✅ | `f3d28c8` |
| 1.3 Review fixes (next-intl precompile, `MemberStatus`, docs) | ✅ | `8f2d8de` |
| 1.4 Bot review nits (`CLAUDE.md`, `smoke-test.mjs` comment) | ✅ | (committed in PR #151) |

### Browser checks

Verified locally (`http://localhost:3001`, signed in as Admin `lrpalaciosdev@gmail.com`) via `browser-verifier` on `feature/web-monorepo`:

| Check | Viewports | Result | Notes |
| --- | --- | --- | --- |
| 1. Dashboard (`/`) | 1440, 1024, 390 | PASS | `es` & `en` nav, greeting, search placeholder, NotificationBell; zero raw ICU syntax, no horizontal overflow (Chrome clamped 390px window to 819px CSS width at 125% zoom) |
| 2. Members list (`/members`) | 1440, 1024, 390 | PASS | `Miembros`, `DataTable` (`Mostrando 1–54 de 54`, 54 `Abrir` actions), zero raw ICU syntax |
| 3. Group detail (`/groups` → `/groups/1`) | 1440, 1024, 390 | PASS | `GP - #1` and detail cards rendered cleanly, no overflow |
| 4. Report detail (`/groups/reports/14`) | 1440, 1024, 390 | PASS | Local date/time, author line, report sections & care section rendered cleanly |
| 5. Guest detail (`/guests` → `/guests/1`) | 1440, 1024, 390 | PASS | `Ana Rivas Cuadra`, `Invitado` badge, `PersonTabs` (`Perfil`/`Historial`) |
| 6. User menu, church switcher, `en`/`es` & dark mode | 1440 | PASS | Account menu (`en`/`es`), `Staff app · v0.0.1` / `App del personal · v0.0.1`, dark mode (`html.dark`, bg `rgb(8, 26, 49)`), `ChurchContextCard` switcher; restored to `es` + light |

- **Console errors:** none
- **Failed requests:** none
- **Not checked:** other user roles (open-only check on signed-in Admin session); inactive guest badge/reason chip (`/guests/1` is active).

### Decisions and deviations

- `report-timeline` (`apps/members/components/report-timeline/`) was kept in `apps/members` per Rule 5 ("When unsure, leave it in the app"), as it depends on members-app components (`ReportPersonChip`, `PrayerPill`, `GuestDatePicker`, `LogCareButton`) and `small-groups-api/types`.
- `AppShell`, `Topbar`, `ChurchContextCard`, and `NotificationBell` were decoupled from `apps/members` via props (`SearchComponent`, `onBeforeSignOut`, `onLocaleChange`, `onSwitchChurch`, `notificationActions`); `apps/members/components/members-app-shell.tsx` wires them along with `<RegisterServiceWorker />` so `packages/ui` never imports from an app.
- `Sidebar` badge aria-labels (`conversationsBadgeLabel`, `conversationsUnreadDotLabel`, `careBadgeLabel`) were placed under `Sidebar` in `packages/ui/messages/{en,es}.json` (same English/Spanish copy) so `packages/ui` does not depend on `Care` or `Conversations` namespaces.
- `tokens/build.mjs` landing repo lookup was updated to `../../..` so `pnpm tokens --check` resolves `../landing/brand` from `packages/ui/`.

## Stage 1.1: Workspace root + move into `apps/members`

**Files:** `pnpm-workspace.yaml`, `package.json`, `apps/members/**`, `.github/workflows/ci-members.yml`, `.githooks/pre-push`, `.claude/**`, `.gitignore`, `.dockerignore`, `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`.

### Checklist

- [x] `git mv` app code/config into `apps/members/`.
- [x] Root `pnpm-workspace.yaml` with `packages: ['apps/*', 'packages/*']` and existing `allowBuilds`.
- [x] Root `package.json` (`private: true`, workspace scripts, `dev` port 3001).
- [x] `apps/members/package.json` (`name: "@ekklesiaio/members"`).
- [x] `apps/members/next.config.mjs` (`outputFileTracingRoot`).
- [x] `apps/members/Dockerfile` built from `web/` root, `CMD ["node", "apps/members/server.js"]`.
- [x] `.github/workflows/ci-members.yml` replacing `ci.yml` with path filters.
- [x] Hooks, `.claude/`, and docs paths updated.
- [x] `pnpm install`, `pnpm test`, `tsc --noEmit`, `eslint`, `pnpm tokens --check`, `pnpm build` (and Docker + `pnpm smoke` if accessible).

## Stage 1.2: Extract `packages/ui` (`@ekklesiaio/ui`)

**Files:** `packages/ui/**`, `apps/members/**`, `apps/members/Dockerfile`.

### Checklist

- [x] `packages/ui/package.json` (`name: "@ekklesiaio/ui"`, `private: true`, subpath `exports`, `peerDependencies`).
- [x] `apps/members/package.json` (`"@ekklesiaio/ui": "workspace:*"`) and `next.config.mjs` (`transpilePackages: ['@ekklesiaio/ui']`).
- [x] Move shell, `navigation.ts`, auth/session glue, `lib/env`, i18n + `packages/ui/messages/{en,es}.json`, design tokens + `tokens/build.mjs`, and shared display components.
- [x] Update `apps/members/Dockerfile` bind mounts for `packages/ui/package.json`.
- [x] `pnpm build`, `pnpm test:all`, `tsc --noEmit`, `eslint`, `pnpm tokens --check` (and Docker + `pnpm smoke` if accessible).

## Not in this spec

- `apps/guests`, product switcher, and ALB path rules (`docs/specs/guests-zone.md`).
- Turborepo build caching.
