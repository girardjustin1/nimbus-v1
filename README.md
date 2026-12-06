<p>
  <img src="logos/Nimbus-blue.svg" alt="Nimbus" height="40" />
</p>

# Nimbus Design System

One design system for the whole Nimbus publisher dashboard: the tokens, components and
rules, and all 92 screens of the product rebuilt on them, in a Storybook you can open
and click through.

### [Open the live Storybook →](https://girardjustin1.github.io/nimbus-v1/)

Sister system: [Nimbus Blog Design](https://girardjustin1.github.io/nimbus-webflow/),
the design system for the Nimbus blog and website.

---

## 📖 The case, briefly

**The problem.** The dashboard had no design source of truth. Each area grew its own
styles, so the same table, field or tab looked different from page to page.

**What was built.** One style guide, a token set generated from the Nimbus Figma
export, and a component library. Then every screen of the dashboard was rebuilt on
them as a clickable prototype that keeps the live product's structure and wording, so
the only thing that differs is styling.

**How it was agreed.** The rules were settled with the product team in review rounds,
starting with one area (the Deal Activation System, six rounds) and then applied to
the whole application. Every review is kept: what was shown, what was decided and what
was left open.

**Where it goes next.** Storybook is where a style is agreed before anything is
ported. The Transition section tracks, round by round, how the agreed styles reach the
live dashboard.

| | |
| --- | --- |
| **92** screens | the full application prototype, across **7** product areas |
| **19** base components | buttons, inputs, selects, toggles and the rest of the form kit |
| **23** application patterns | tables, navigation, modals, filter bars, date pickers and more |
| **15** chart types | one chart library on the same tokens |
| **7** reviews | each recorded with a summary, the changes, and the options compared |
| **885** pages and stories | everything above, documented in one Storybook |

## 🧭 Start here

New to it? This path takes about ten minutes, from the whole to the detail.

1. **[Overview](https://girardjustin1.github.io/nimbus-v1/?path=/docs/start-here-overview--docs)**: what this is, with live screens from
   each area of the product.
2. **[The full application](https://girardjustin1.github.io/nimbus-v1/app/)**: the prototype itself. Click through the
   dashboard as a publisher would. The
   [screen index](https://girardjustin1.github.io/nimbus-v1/?path=/docs/prototypes-full-application-screen-index--docs) lists every screen.
3. **[Style guide](https://girardjustin1.github.io/nimbus-v1/?path=/docs/start-here-style-guide--docs)**: the rules for type, colour,
   tables, reporting pages, controls, charts and copy, each shown on a real screen.
4. **[Tokens](https://girardjustin1.github.io/nimbus-v1/?path=/docs/design-system-nimbus-tokens-overview--docs)** and components: the
   detail. A good first component is the
   [app navigation sidebar](https://girardjustin1.github.io/nimbus-v1/?path=/docs/design-system-application-ui-app-navigation-sidebar--docs).
5. **[The six DAS rounds](https://girardjustin1.github.io/nimbus-v1/?path=/docs/prototypes-deal-activation-system-rounds--docs)** and
   **[Process & roadmap](https://girardjustin1.github.io/nimbus-v1/?path=/docs/start-here-process-roadmap--docs)**: how the rules were
   reached and what comes next.

## 🗺️ Map of the Storybook

Seven sections in the sidebar. The first three are open when you arrive. The last four
hold the process and the history, and start closed.

| Section | What's inside |
| --- | --- |
| **Start Here** | Overview · Style guide · Process & roadmap · How to review |
| **Prototypes** | **Full application**: a screen index, then one folder per page with a story per state (Reporting, Demand, Deal Activation System, AdOps, SDK & Docs, Finance, Settings). **Performance Insights**: the rounds and the research behind them. **Deal Activation System**: the six rounds, the Campaign Setup spec, and every component on the setup page |
| **Design System** | Styles (colour, typography, icons, elevation, shape, logos) · Nimbus Tokens · Base Components · Application UI · Chart library · Imagery · Account Login |
| **Transition** | How the reviewed styles reach the dashboard: an overview of the loop and the rules, then one folder per round of product's changes. Round 1 holds a summary, the list of changes, before and after, the style guide, the components and the screens |
| **Reviews** | One folder per review with product, newest first, named `<date> · <topic>`. Each has the same pages: **Summary** (what was reviewed, decisions, what was left open), **Walkthrough** where there is one, **Changes** (before and after) and **Concepts** where options were compared |
| **Research** | Typography Audit · Typography Rules · Table audit · Engineering constraints |
| **Archive** | Earlier work that has been replaced, kept viewable: App Screens, DAS early concepts, the DAS Studio concept, Performance Insights concepts. *About the archive* says what replaced each |

## 🎨 The system: brand & tokens

The theme is generated from the Nimbus design tokens in `reference/styles/` and
applied in `src/styles/theme.css`:

- **Brand:** pink primary (`#DA6EA3` / `--color-brand-500`) with teal (`#37B6B7`) as
  the secondary / `_alt` accent. Deeper tones (`#A94579`, `#1F7F80`) are used where
  white text needs accessible contrast.
- **Neutrals:** a warm gray scale for surfaces, text and borders.
- **Typography:** Proxima Nova on the Nimbus type scale (`text-md` 15px, `text-sm`
  13px, `text-xl` 26px, display sizes up to 72px).
- **Radius & spacing:** Nimbus token values (e.g. `radius-md` 8px).

Light and dark modes are both defined. Reuse the theme classes (`bg-brand-solid`,
`text-primary`, `border-secondary`, `text-md`, …) and new work inherits the brand
automatically.

## 🤝 Sister system

**Nimbus Blog Design** is the design system for the Nimbus blog and website, built for
Webflow. The two share the Nimbus brand: this one covers the product dashboard, that
one covers the blog.

- Live: [girardjustin1.github.io/nimbus-webflow](https://girardjustin1.github.io/nimbus-webflow/)
- Repo: [github.com/girardjustin1/nimbus-webflow](https://github.com/girardjustin1/nimbus-webflow)

## 🔗 Every link

The same site is published to two hosts. GitHub Pages is the primary; Netlify builds
the same site and is the backup. If one is behind (for example during a GitHub Actions
outage), use the other.

| What | GitHub Pages (primary) | Netlify (backup) | Local |
| --- | --- | --- | --- |
| **Storybook** (design system) | [girardjustin1.github.io/nimbus-v1](https://girardjustin1.github.io/nimbus-v1/) | [nimbus-ds-v1.netlify.app](https://nimbus-ds-v1.netlify.app/) | `npm run storybook` → http://localhost:6006 |
| **Prototype: Full application** | […/nimbus-v1/app/](https://girardjustin1.github.io/nimbus-v1/app/) | […netlify.app/app/](https://nimbus-ds-v1.netlify.app/app/) | `npm run proto:dev` → http://localhost:5195/app/ |
| **Prototype: Deal Activation System** | […/nimbus-v1/das/](https://girardjustin1.github.io/nimbus-v1/das/) | […netlify.app/das/](https://nimbus-ds-v1.netlify.app/das/) | `npm run proto:dev` → http://localhost:5195/das/ |
| **Prototype: Performance Insights** | […/nimbus-v1/performance-insights/](https://girardjustin1.github.io/nimbus-v1/performance-insights/) | […netlify.app/performance-insights/](https://nimbus-ds-v1.netlify.app/performance-insights/) | `npm run proto:dev` → http://localhost:5195/performance-insights/ |
| **Prototype: DAS Studio** | […/nimbus-v1/das-studio/](https://girardjustin1.github.io/nimbus-v1/das-studio/) | […netlify.app/das-studio/](https://nimbus-ds-v1.netlify.app/das-studio/) | `npm run proto:dev` → http://localhost:5195/das-studio/ |

Everything on `main` deploys automatically to both hosts. Merge to `main`, and a couple
of minutes later the links above show the new version.

## 🧪 The prototypes in detail

Prototypes are standalone apps, separate from Storybook, built from the same
components. Each has its own URL, a toolbar to switch screens and versions, and a
shareable link for every screen. The bare URL always opens the **latest** version;
older versions stay live (`…/das/v1/`, `…/das/v2/`, …).

### Deal Activation System: Extended Targeting

**Round 3 is current** (built from the 2 Oct review, updated from the 5 Oct review).
Rounds 1 (22 Sep) and 2 (1 Oct) stay live, unchanged, at `…/das/v1/` and `…/das/v2/`.

[Open prototype →](https://girardjustin1.github.io/nimbus-v1/das/) ([backup](https://nimbus-ds-v1.netlify.app/das/)) ·
[Campaign Setup spec](https://girardjustin1.github.io/nimbus-v1/?path=/docs/prototypes-deal-activation-system-campaign-setup-spec--docs) ([backup](https://nimbus-ds-v1.netlify.app/?path=/docs/prototypes-deal-activation-system-campaign-setup-spec--docs))

> **The experience.** A publisher sets up a direct-sold campaign on one page. Everything
> they choose from a library they already built (deal, priority, frequency cap, geos,
> apps, keywords, creative) works the same way: click or press ↓ for the whole list
> A–Z, type to narrow, Enter to pick. Apps, keywords and creative land in tables rather
> than chips. A rail on the right counts the product's five steps and ends in Review,
> which opens a modal with Publish and Publish & Duplicate. Two libraries sit behind the
> form: assets (markup pasted and previewed live) and keywords (with Keyword Health,
> which shows whether keywords are actually arriving).

**From the 5 Oct review:**
- **Type:** Proxima Nova, extra-bold headlines, bold black labels, and nothing under 15px.
- **Layout:** instructions sit above the control, and errors below it.
- **Pickers:** Flight Dates are dates only, and every picker has a Done button.
- **Published campaigns** offer Duplicate, and the setup tabs are gone.
- **Copy switch:** a toolbar control shows staging's original wording, or ours with new
  copy highlighted or hidden.

| Area | Screens (43) |
| --- | --- |
| Deal activation setup (14) | Empty form · General · Auction Rules · Budget · Targeting · Creative · Ready to review · Keywords in a modal · Publish & Duplicate in a footer · After Publish & Duplicate · Review modal · Review found problems · End before the start · Published |
| Right rail: two concepts (3) | Summary → Review → Publish · Live validation → Publish · Live validation, with problems |
| Manage assets (10) | Asset Setup (empty · filled) · markup validation (clean · four faults · macros) · View All Assets (· searching) · Asset detail (edit · serving now) · Can't delete a live asset |
| Manage keywords (9) | Keyword Setup (empty · filled) · View All Keywords (· nothing yet) · Keyword detail (· never arrived) · Delete blocked · Delete OK · Keyword Health |
| Manage campaigns (3) | Delivery view · Searching · Compare |
| After publishing (4) | A: One page · B: Delivery first · C: Campaign as one sentence · D: Performance |

### Performance Insights: Reporting redesign

[Open prototype →](https://girardjustin1.github.io/nimbus-v1/performance-insights/) ([backup](https://nimbus-ds-v1.netlify.app/performance-insights/)) ·
[Storybook concepts](https://girardjustin1.github.io/nimbus-v1/?path=/docs/archive-performance-insights-concepts-overview--docs)

> **The experience.** A publisher opens Performance Insights and starts from a template
> or saved query instead of a blank wall of checkboxes. They build a question as one
> readable sentence ("show revenue and eCPM by demand source for the last 7 days…")
> that only runs when they ask, see every number next to its change from the previous
> period, and build any breakdown by dragging fields into a pivot that rebuilds live.
> Saved queries show their date range, trend and latest number at a glance.

| Concept | Screens |
| --- | --- |
| A: Start page | Templates & saved queries · Searching · Search with no results |
| B: Question bar | Results · Metric picker open · Edited, not yet run · Save dialog · Saved confirmation |
| C: Explorer (drag to build) | Default · Country by platform · Filtered · No columns · Too many columns · Empty · Rail collapsed. Drag fields from the right rail; the layout is kept in the link |
| Saved Queries (reference) | Today's page |
| D: Smart table | 15 states: filters, grouping, search, first run, loading, selection, row menu, schedule, delete, bulk delete, undo |
| E: Preview cards | All · Filtered by type · "Why this?" open · Recommendation dismissed |
| F: Date-range timeline | By account · By report type · Bar selected · Ended ranges highlighted |
| G: List + preview | Saved · Recommendation · Ended range · Loading · Share |

### DAS Studio: build with the result in view

[Open prototype →](https://girardjustin1.github.io/nimbus-v1/das-studio/) ([backup](https://nimbus-ds-v1.netlify.app/das-studio/)) ·
[Storybook concept](https://girardjustin1.github.io/nimbus-v1/?path=/docs/archive-das-studio-concept-overview--docs)

> **The experience.** A publisher builds a deal campaign in a focused, full-screen
> studio: pick a goal from four visual tiles, name the deal, choose who sees it, then set
> budget, bid and dates. A live panel estimates delivery likelihood, impressions and
> reach as they go. While building the creative, the ad renders in a real app screen
> beside the form (banner, interstitial, rewarded video or native) and updates with
> every keystroke. Review leads with the flight, budget and a render of the ad, and a
> full-screen preview steps through every moment of the format on phone or tablet.

| Step | Screens |
| --- | --- |
| 1: Goal | Start from scratch · Goal chosen · Next without a goal |
| 2: Deal & campaign | Deal & campaign |
| 3: Audience | Audience · Too narrow |
| 4: Budget & schedule | Budget, bid & schedule · Bid below range · Calendar open · Fallback goal |
| 5: Creative & preview | Nothing added · Interstitial · Banner · Rewarded video · Rewarded end card · Native |
| 6: Review & publish | Ready · Publish pressed with problems · Published |
| Full-screen preview | Phone · Tablet · Banner moments · Rewarded end card · Processing |

Back / Next keep your choices from step to step. Opening a screen's link directly
starts from that screen's sample state.

> All prototype data is **fictional sample data**. The Pages site is public, so never
> add real publisher data, internal figures or people's names.

---

# For contributors

Built with **React 19 · TypeScript · Tailwind CSS v4 · React Aria · Recharts ·
Storybook 10 · Vite.**

## 🚀 Getting started

Requires **Node 22+** and npm.

```bash
git clone https://github.com/girardjustin1/nimbus-v1.git
cd nimbus-v1
npm install
npm run storybook     # design system → http://localhost:6006
npm run proto:dev     # prototypes    → http://localhost:5195/das/  and  /performance-insights/
```

No tokens or secrets are needed. Icons come from the free `@untitledui/icons` set.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run storybook` | Storybook dev server (port 6006) |
| `npm run build-storybook` | Static Storybook → `storybook-static/` |
| `npm run proto:dev` | Standalone prototypes dev server (port 5195) |
| `npm run proto:build` | Static prototypes → `dist-prototypes/` |
| `npm run typecheck` | TypeScript (`tsc -b`) across `src/` and `prototypes/` |
| `npm run lint` | ESLint |
| `npm run test` | All tests: unit (Node) + Storybook (every story rendered in headless Chromium) |
| `npm run test:unit` / `test:storybook` | Just one of the two test suites |
| `npm run validate` | Everything CI runs: typecheck, lint, tests, both builds |
| `npm run dev` / `build` | The starter Vite app in `src/main.tsx` (not deployed) |

Storybook tests need Playwright's Chromium once per machine:
`npx playwright install chromium`.

## 🗂️ Project structure

```
.
├── src/                          # the design system
│   ├── components/
│   │   ├── base/                 # Base Components (buttons, inputs, select, …)
│   │   ├── application/          # Application UI (table, nav, charts, modals, …)
│   │   ├── foundations/          # Styles stories (color, type, icons, logos)
│   │   └── shared-assets/
│   ├── pages/
│   │   ├── intro/                # the shared kit for front pages (ui.tsx: Hero, PageHeader,
│   │   │                         # Cta, cards, More, Archived) and each page's sections
│   │   ├── full-application/     # Start Here: overview, style guide, process, how to review
│   │   ├── das-prototypes/       # Prototypes › Deal Activation System › Rounds
│   │   ├── nov-13/               # Prototypes › Full application (stories per page) and
│   │   │                         # the Nov 13 review summary
│   │   ├── nov-06/ oct-29/ oct-26/ oct-17/ prototype-3/ sept-22/   # Reviews
│   │   ├── deal-activation-system/   # Campaign Setup spec and inventory; Round 1, Round 2
│   │   │                             # and studio/ are under Archive
│   │   ├── performance-insights/     # Chart library; the concepts are under Archive
│   │   ├── app-screens/          # Archive › App Screens
│   │   ├── archive/              # About the archive
│   │   └── auth/                 # Design System › Account Login
│   └── styles/                   # theme.css (Nimbus tokens), globals, typography
├── prototypes/                   # standalone, versioned prototype apps
│   ├── vite.config.ts            # one multi-page build; finds every version
│   ├── shared/                   # prototype toolbar/index frame + styles
│   ├── das/                      # index.html (→ latest) · versions.ts · v1/ v2/ v3/
│   ├── performance-insights/     # same shape
│   └── das-studio/               # same shape; screens come from src/…/studio
├── .storybook/                   # Storybook config, sidebar order (preview.tsx) and
│                                 # static/legacy-redirects.js (old links)
├── .github/workflows/            # CI, Pages deploy
├── reference/                    # design sources: token export, screen exports
└── logos/
```

## 🛠️ Working in the repo

**Workflow:** branch off `main` → open a PR → CI must pass → merge → Pages redeploys.

- **Add a component or screen.** Put it under `src/`, next to a `*.stories.tsx` with
  `title: "<Folder>/<Section>/<Name>"`, where the folder is one of the seven sections in the map above. It shows
  up there automatically.
  Sidebar order lives in `.storybook/preview.tsx`.
- **Start a new prototype round.** Copy the latest version folder
  (`cp -R prototypes/das/v1 prototypes/das/v2`), change `meta("v1")` to `meta("v2")`
  in `v2/main.tsx`, and add a `v2` row to `prototypes/das/versions.ts`. The bare URL
  now opens v2, and v1 stays untouched. Details: [`prototypes/README.md`](prototypes/README.md).
- **Add a new prototype.** Copy `prototypes/performance-insights/` to
  `prototypes/<name>/`, edit its `versions.ts` and `v1/screens.tsx`, and add a card to
  the Start Here overview (`src/pages/intro/overview-sections.tsx`). The build finds it automatically and deploys it to
  `/nimbus-v1/<name>/`.
- **Promote a pattern.** When a prototype introduces something reusable (e.g. the
  keyword chip input or delivery bar), move it into `src/components/` with a story so
  every screen can use it.
- **Add a review.** A new folder under `Reviews/` named `<date> · <topic>`, with a
  Summary that opens with `ReviewHeader` (`src/pages/intro/review-header.tsx`), then
  Changes, and a Walkthrough or Concepts if the review needs them.
- **Archive, don't hide.** A replaced page moves under `Archive/` with a note saying
  what replaced it. Nothing in the sidebar is hidden.
- **Prototype 3's setup inventory** (`src/pages/deal-activation-system/campaign-setup/`)
  imports the prototype's own components through `harness.tsx`. Change the component in
  `prototypes/das/v3/screens/` and the story follows.

Three rules keep the Storybook tidy:

- **One home per fact.** Process lives in *Process & roadmap*, rules in the *Style guide*,
  what a review decided in that review's *Summary*. Other pages link there.
- **Archive, don't delete.** Move a replaced page under `Archive/` and open it with the
  `Archived` note (`src/pages/intro/ui.tsx`) pointing at what replaced it.
- **Old links keep working.** Every story id that was public before the 14 Nov 2026
  regroup is listed in `.storybook/static/legacy-redirects.js`. If you rename a page,
  add its old id there.

## ✅ Quality checks

Every pull request runs **[CI](.github/workflows/ci.yml)**: type-check, lint, unit
tests, Storybook tests, and both builds. Run the same thing locally with
`npm run validate`.

- **Lint:** ESLint with TypeScript and React Hooks rules. It's currently at 0 errors
  and 0 warnings. A leading `_` marks an intentionally unused name.
- **Unit tests** (`*.test.ts`): pacing logic, sample-data consistency, tag-input ID
  reconciliation, and the prototype version registry (every listed version must exist
  and be wired up).
- **Storybook tests:** every story is rendered in headless Chromium, so a broken
  screen fails CI.

## 🌐 Deployment

Every push to `main` deploys the same site, Storybook with the prototypes beside it, to
two hosts.

**GitHub Pages (primary).** [`deploy-storybook.yml`](.github/workflows/deploy-storybook.yml)
builds and publishes it. Progress shows under the repo's **Actions** tab.

```
https://girardjustin1.github.io/nimbus-v1/                        Storybook
https://girardjustin1.github.io/nimbus-v1/das/                    DAS prototype (latest)
https://girardjustin1.github.io/nimbus-v1/performance-insights/   PI prototype (latest)
https://girardjustin1.github.io/nimbus-v1/das-studio/             DAS Studio prototype (latest)
```

**Netlify (backup).** [`netlify.toml`](netlify.toml) holds the build: the same commands,
publishing `storybook-static/`, on Node 22. Netlify builds on its own machines, so it
stays current when GitHub Actions is delayed. Progress shows in the Netlify project's
**Deploys** tab.

```
https://nimbus-ds-v1.netlify.app/                        Storybook
https://nimbus-ds-v1.netlify.app/das/                    DAS prototype (latest)
https://nimbus-ds-v1.netlify.app/performance-insights/   PI prototype (latest)
https://nimbus-ds-v1.netlify.app/das-studio/             DAS Studio prototype (latest)
```

Every link inside the site is relative, so it works the same on either host.

## ⚠️ Good to know

- **Both hosts are public.** Anyone with a link can open Storybook and the prototypes,
  on GitHub Pages or Netlify. By default Netlify also publishes a preview for each pull
  request. Keep data fictional, and keep internal material (briefs, PDFs, staging
  screenshots) out of the repo. `reference/das-system/` is gitignored for this reason.
- **Vendored components.** `src/components/`, `src/hooks/`, `src/utils/` and
  `src/providers/` started from the Untitled UI React kit and are treated as vendored:
  lint reports findings there as warnings rather than errors, so the originals stay
  recognisable. Prefer wrapping or composing over editing them in place.
- **PRO icons (optional).** `@untitledui-pro/icons` isn't installed. To add it, put
  `UNTITLEDUI_PRO_TOKEN` in a local `.env` (read by `.npmrc`) and as a repository
  secret for CI.
- **Ports.** Storybook runs on 6006 and the prototypes on 5195. Locally, the
  The front pages' prototype buttons expect 5195, and the prototypes' "Design system"
  link expects 6006. The prototype server won't silently switch ports if 5195 is taken.
  Storybook will, so if it lands elsewhere (e.g. `npm run storybook -- -p 6007`), that
  one link won't match.
- **Formatting.** Prettier is configured (`.prettierrc`) but not enforced in CI yet,
  and some older files aren't formatted. Format files you touch with
  `npx prettier --write <file>`.
- **AI assistance.** [`CLAUDE.md`](CLAUDE.md) documents the component library's
  conventions (React Aria patterns, styling, icons) for AI coding assistants.
