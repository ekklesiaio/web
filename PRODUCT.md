# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Responsive web app (installable PWA with Web Push). Used on phones and laptops alike.

## Users

Church staff and volunteer leaders, each seeing only what their role's permissions allow
(`auth-server/src/permissions/statements.ts`; the app checks permissions, never role names).

- **Small-group leaders and deacons** lead one or a few groups. Their job: file the weekly
  report (attendance, what happened, prayer requests, people to follow up, or "no meeting"),
  keep their group's roster and order, log care, and answer elders' questions on their reports.
- **Elders and admins** shepherd the whole church. Their job: see what needs them today
  (*For you*: replies waiting, care needing attention, people to check on, what's coming up),
  check weekly how every group is doing (*Report status*), follow up prayer and care, and
  encourage leaders (*Leader activity*, explicitly not a ranking).
- **Admins** also manage people and access: invitations, roles per church, members' records.
- **`user`** role: a regular member with only a greeting page and My profile, the baseline for
  member-facing features later.
- **Assimilation team** (planned, Guests product): volunteers who register first-time visitors at
  a welcome table, record Sunday attendance and follow up guests who stop coming. A separate
  group of people from the elders.

Device use is mixed for every role: some leaders file reports on a phone, others at a desk, and
the same holds for elders. Neither phone nor desktop is a fallback.

## Product Purpose

ekklesiaio helps a church see what is happening beyond Sunday and act on it. Small-group leaders
record each week simply; church leadership turns those records into pastoral action: care,
prayer, a conversation with the leader, a call to someone who stopped coming. Success is that
nobody slips away unnoticed, leaders feel supported rather than audited, and elders know where
they are needed without digging.

## Positioning

**Shepherding, not administration.** The weekly small-group report is the source; care, prayer,
conversations, "people to check on" and leader activity are built from it. Member records exist
to serve that pastoral loop, not as a church database for its own sake. There is no giving,
event, or check-in management, and the product is not aiming to become a general church
management system.

Public tagline (landing page): "Small-group reporting for churches."

## Operating Context

- **Weekly rhythm.** Leaders report after their meeting; reminder emails nudge them; elders get
  report-submitted emails, in-app notifications and push. The church's time zone (from `GET /me`)
  defines the week.
- **Daily vs weekly checks.** Elders check *For you* daily ("what needs me?") and *Report status*
  weekly ("how are the groups doing?").
- **Reports are long, careful writing** done in one sitting or across several: they auto-save as
  drafts (device copy first, then server) until submitted. Sections hold items that `@`-tag
  members and guests, which feed each person's timeline.
- **Multi-tenant.** The church is the tenant; a ministry groups churches (Ministerio Cristiano
  Petra: Petra Managua, Petra Carretera Sur). People hold roles per church and switch churches;
  nothing crosses churches.
- **Products.** The members app today; a Guests product (`apps/guests` under `/guests`, same
  origin, same sign-in) is planned, with a product switcher for people who have both.

## Capabilities and Constraints

- **Built:** members (list, detail, add/edit, inactive and reactivated, Profile · Timeline),
  small groups (detail, roster, roles, leader swap, member order, close, guest small groups),
  weekly reports with auto-save, tags, no-meeting and church-wide no-meeting, report
  conversations (elder ↔ leader threads, inbox), prayer requests and prayer & follow-up, care and
  the care log (shared with elders, *Seen by*), insights (people to check on, leader activity),
  For you, groups dashboard, notifications (bell, page, Web Push, email), users and invitations,
  My profile, multi-church switching.
- **Planned:** web monorepo (`apps/members`, `packages/ui`), Storybook + Chromatic replacing the
  design canvas, Guests zone and Guests foundation (`guests-api`), assimilation features. Specs in
  `../docs/specs/`.
- **Stack (existing):** Next.js 16 App Router, HeroUI v3, Tailwind v4, next-intl. Design tokens in
  `tokens/` are the master copy of the brand for this app and the landing page.
- **Signed-in data is never cached** by the service worker.
- **Terminology:** *small group* / *grupo pequeño* (never *célula*); *For you* / *Para ti*;
  *People to check on* / *Personas para contactar*; *no meeting*; *care*; *prayer & follow-up*;
  *Report status*; *leader*, *co-leader*, *elder*, *deacon*; *guest* (not a member yet).
- **Undecided:** member-facing features for the `user` role; ministry-wide views across churches.

## Brand Commitments

- Name and wordmark **EkklesiaIO** (capital E, capital IO), the same in the logo and in text;
  ministry and church names shown as given, never translated. The wordmark is Newsreader
  SemiBold with "IO" in gold, as on the landing page.
- Brand tokens (navy rail, gold accent, Figtree / Newsreader) live in `tokens/` and are
  documented in `docs/design/README.md`; that file and the tokens own the visual rules.
- **Voice:** warm, plain, pastoral; encouragement over judgment (leader activity is "for
  encouragement", never a ranking). Spanish uses *tú*.

## Evidence on Hand

- Real pilot: Ministerio Cristiano Petra (Petra Managua live in production; Petra
  Carretera Sur set up as a second church). No public testimonials, metrics or case studies yet: do not invent them.
- Feature specs and decisions: `../docs/specs/*.md` and `docs/design/*.md`.
- Landing page copy and waitlist: `../landing/messages/`.

## Product Principles

1. **Every record should lead to care.** A report, tag or log is worth capturing only if it helps
   someone notice a person and act; surface what needs attention rather than more data.
2. **Respect the leader's effort.** Reporting must feel light and safe: never lose their words,
   never make them feel graded.
3. **Show each person only their part.** Scope by permission and church; out of scope is simply
   absent.
4. **Daily and weekly are different questions.** Keep "what needs me now" apart from "how are we
   doing".
5. **Spanish first, English equal.** The product is built for Latin American churches first; both
   languages are complete and first-class.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast in both themes (text 4.5:1, borders, focus and icons 3:1); status is never
  color alone; gold never carries text on a light ground.
- Full English and Spanish, no locale in the URL; dates and numbers follow the chosen language.
- Comfortable tap targets below `md`; light and dark themes, following the system by default.
- *Inferred, not confirmed:* users range widely in age and technical comfort (volunteer leaders,
  elders).
