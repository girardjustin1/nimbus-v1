# Contributing

How to run, change and publish the Nimbus Design System. For what it is and where to look,
start with the [README](README.md).

Built with **React 19 · TypeScript · Tailwind CSS v4 · React Aria · Recharts ·
Storybook 10 · Vite.**

## Getting started

Requires **Node 22+** and npm.

```bash
git clone https://github.com/girardjustin1/nimbus-v1.git
cd nimbus-v1
npm install
npm run storybook     # design system → http://localhost:6006
npm run proto:dev     # prototypes    → http://localhost:5195/app/, /das/, /performance-insights/ and /das-studio/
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

## Project structure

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
│   ├── app/                      # the full application: index.html (→ latest) · versions.ts · v1/ v2/
│   ├── das/                      # same shape, v1/ to v6/
│   ├── performance-insights/     # same shape
│   └── das-studio/               # same shape; screens come from src/…/studio
├── .storybook/                   # Storybook config, sidebar order (preview.tsx) and
│                                 # static/legacy-redirects.js (old links)
├── .github/workflows/            # CI, Pages deploy
├── reference/                    # design sources: token export, screen exports
└── logos/
```

## Working in the repo

**Workflow:** branch off `main` → open a PR → CI must pass → merge → Pages redeploys.

- **Add a component or screen.** Put it under `src/`, next to a `*.stories.tsx` with
  `title: "<Folder>/<Section>/<Name>"`, where the folder is one of the seven sidebar sections (Start Here, Prototypes, Design
  System, Transition, Reviews, Research, Archive). It shows up there automatically.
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
- **The setup inventory** (`src/pages/deal-activation-system/campaign-setup/`) imports
  the DAS prototype's own components through `harness.tsx`. Change the component in the
  version folder it imports from (`prototypes/das/v5/screens/`, with a few from `v1`)
  and the story follows.

Three rules keep the Storybook tidy:

- **One home per fact.** Process lives in *Process & roadmap*, rules in the *Style guide*,
  what a review decided in that review's *Summary*. Other pages link there.
- **Archive, don't delete.** Move a replaced page under `Archive/` and open it with the
  `Archived` note (`src/pages/intro/ui.tsx`) pointing at what replaced it.
- **Old links keep working.** Every story id that was public before the 14 Nov 2026
  regroup is listed in `.storybook/static/legacy-redirects.js`. If you rename a page,
  add its old id there.

## Quality checks

Every pull request runs **[CI](.github/workflows/ci.yml)**: type-check, lint, unit
tests, Storybook tests, and both builds. Run the same thing locally with
`npm run validate`.

- **Lint:** ESLint with TypeScript and React Hooks rules. It currently reports 0 errors.
  Warnings do not fail CI. A leading `_` marks an intentionally unused name.
- **Unit tests** (`*.test.ts`): pacing logic, sample-data consistency, tag-input ID
  reconciliation, and the prototype version registry (every listed version must exist
  and be wired up).
- **Storybook tests:** every story is rendered in headless Chromium, so a broken
  screen fails CI.

## Deployment

Every push to `main` deploys the same site, Storybook with the prototypes beside it, to
two hosts.

**GitHub Pages (primary).** [`deploy-storybook.yml`](.github/workflows/deploy-storybook.yml)
builds and publishes it. Progress shows under the repo's **Actions** tab.

```
https://girardjustin1.github.io/nimbus-v1/                        Storybook
https://girardjustin1.github.io/nimbus-v1/app/                    Full application prototype (latest)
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
https://nimbus-ds-v1.netlify.app/app/                    Full application prototype (latest)
https://nimbus-ds-v1.netlify.app/das/                    DAS prototype (latest)
https://nimbus-ds-v1.netlify.app/performance-insights/   PI prototype (latest)
https://nimbus-ds-v1.netlify.app/das-studio/             DAS Studio prototype (latest)
```

Every link inside the site is relative, so it works the same on either host.

### Every link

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

## Good to know

- **Both hosts are public.** Anyone with a link can open Storybook and the prototypes,
  on GitHub Pages or Netlify. By default Netlify also publishes a preview for each pull
  request. Keep data fictional, and keep internal material (briefs, PDFs, staging
  screenshots) out of the repo. `reference/das-system/` is gitignored for this reason.
- **Vendored components.** `src/components/`, `src/hooks/`, `src/utils/` and
  `src/providers/` started from the Untitled UI React kit and are treated as vendored:
  lint reports findings there as warnings rather than errors, so the originals stay
  recognizable. Prefer wrapping or composing over editing them in place.
- **PRO icons (optional).** `@untitledui-pro/icons` isn't installed. To add it, put
  `UNTITLEDUI_PRO_TOKEN` in a local `.env` (read by `.npmrc`) and as a repository
  secret for CI.
- **Ports.** Storybook runs on 6006 and the prototypes on 5195. Locally, the
  front pages' prototype buttons expect 5195, and the prototypes' "Design system"
  link expects 6006. The prototype server won't silently switch ports if 5195 is taken.
  Storybook will, so if it lands elsewhere (e.g. `npm run storybook -- -p 6007`), that
  one link won't match.
- **Formatting.** Prettier is configured (`.prettierrc`) but not enforced in CI yet,
  and some older files aren't formatted. Format files you touch with
  `npx prettier --write <file>`.
- **AI assistance.** [`CLAUDE.md`](CLAUDE.md) documents the component library's
  conventions (React Aria patterns, styling, icons) for AI coding assistants.
