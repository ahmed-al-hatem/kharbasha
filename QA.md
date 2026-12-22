# Kharbasha private preview review

## Release boundary

The approved inventory (GAPS.md, now in the private archive) covers 10 P0 and 18 P1 components. The 26 missing designs remain on hold, including Command and Field. The documentation uses Dialog and Input for search. No public registry deployment or promotion to main.

## Reproduction

Use Node 24 and pnpm 11.25.0. From the project root run `pnpm build`, `pnpm typecheck`, `pnpm lint` and `pnpm test`. Start the production site with `pnpm --filter @kharbasha/docs start`. The review used a separate Git worktree with the installed dependency files linked locally. An offline frozen install could not validate the missing @emnapi/runtime registry metadata. A fresh online installation still needs verification.

The suite has 7 token tests, 68 UI tests, 7 CLI checks and 1 docs inventory test covering all 28 routes. The style scan rejects literal colors, fixed measurements, physical sides and arbitrary utilities in component, library and style source. The [token report](packages/tokens/README.md) describes the AA substitutions and their limits.

## Visual comparison

Compared the reference landing HTML and CSS with the production docs at 1440 and 375 CSS pixels, using local copies of the source fonts. The reference logo asset was unavailable in this local rendering. The check focused on the UI, excluding native apps and OS simulators.

| Feature | TwinDesk | Kharbasha |
| --- | --- | --- |
| Page | Warm paper, fine square grid, centered mobile headline | Same grid rhythm and font families. The heading uses a yellow stroke in place of the red underline. |
| Primary action | Yellow download button, ink border and offset shadow | Same treatment with a shorter, single-line action and mirrored arrow. |
| Second column | Illustrated desk behind a thick ink frame | Interactive project card, tape and face sticker. It moves under the actions on phones. |
| Header | Release badge, download control and dashed rule | Search, theme and direction controls and solid rule. |
| Dark and RTL | No equivalent landing reference | Derived dark paper and ink. Logical ordering, mirrored arrows and isolated code. The documentation language stays English. |

## Remaining release checks

- NFR-04 requires two versions of each major browser. The current browser run covers Chromium. Safari, Firefox, Edge and prior versions still need independent runs.
- NFR-03 has ESM subpaths, CSS and font side-effect declarations and dynamically imported demos. Bundle budgets and render profiling remain unmeasured.
- Automated axe checks cover rendered views. They cannot establish complete accessibility across every interaction, device and screen reader. Retest overlays, focus return, reduced motion and gestures with assistive technology before public release.

## Production browser run

The four root commands passed on the reviewed source. Chromium rendered the landing page in light LTR at 1440 and 390 and dark RTL at 1280 and 375. It also loaded the guide, foundations, blocks and 28 component pages at 360 dark RTL, 768 dark LTR and 1366 light LTR. All component views contained a live example and API table. There was no document-wide horizontal overflow. The 360 checks found no visible button, link or input below 44 by 44 in the live example area or header tools. This excludes closed popups and inline prose links.

Axe reported zero violations for wcag2a, wcag2aa, wcag21a and wcag21aa on the four home views, the 360 and 1366 pages and the extra 1440 Button page. These are 67 snapshots, including repeated routes. Exercised Preview to Code, Ctrl+K to Accordion, copy feedback, theme change, direction change, Arabic task entry and Undo. Fixed the search label, RTL count ordering and the Undo resubmission observed during review.

## Handover fixes · 21 December 2026 (Claude Code)

- Root commands on `dev`: typecheck, lint and build pass. Tests: 94 Vitest in 43 files, 7 token, 7 CLI and 1 docs (37 routes) = 109 passing.
- axe-core 4.14 in Chromium on the 9 new P0 pages and Button, in light LTR and dark RTL: 0 violations, 0 console errors. The earlier 128-snapshot run on the 28 original pages also had 0 violations.
- Known axe note: while Select's listbox is open, axe reports `aria-hidden-focus` for page siblings. Radix hides siblings for its modal popup and traps focus in the listbox (verified: Tab stays inside), so those elements are not reachable. Dropdown Menu and Menubar report none.
- Dark offset shadow: 3.12:1 on the canvas and 3.00:1 on cards (was 1.28 and 1.34). Guarded by a token test.
- Still open: Firefox and WebKit (NFR-04), bundle size and Lighthouse (NFR-03), clean Next.js and Vite installs. These are Task 4.

## Task 4 · Release QA · 21 December 2026 (Claude Code)

Source: `dev` after `fix/icon-svg-size` and `fix/docs-font-cls`. Local production build of the docs site.

### Browsers (NFR-04)

| Engine | Version | axe snapshots (41 pages × light/dark × LTR/RTL) | Violations | Console errors | Keyboard smoke (5) |
| --- | --- | ---: | ---: | ---: | --- |
| Chromium | 158 | 164 | 0 | 0 | 5/5 pass |
| Firefox | 155 | 164 | 0 | 0 real (1 font download aborted by fast navigation) | 5/5 pass |
| WebKit (Safari engine) | 26.6 | 164 | 0 | 0 (was 3,292 before the Icon fix) | 5/5 pass |

Keyboard smoke: Dialog open, Tab trap and Escape focus return; Select keyboard choice; Dropdown Menu End and Escape; theme and RTL toggles; Ctrl+K search to a component page. Edge uses Chromium. Real Safari on macOS/iOS, prior browser versions, screen readers and touch devices were not tested.

Screenshots at 1440 × 900 match `handoff/screenshots/Kharbasha.png` (now in the private archive repo `ahmed-al-hatem/kharbasha-handoff-archive`): 0.5% (Chromium), 1.7% (WebKit) and 2.1% (Firefox) of pixels differ, mostly the component count (28 → 37) and font rasterization.

Fixed during QA: `Icon` passed `var(--icon-*)` as SVG presentation attributes, which WebKit rejects with an error per icon. Icons are now sized in CSS through `[data-kh-icon]` with zero specificity.

### Size and performance (NFR-03)

esbuild, minified ESM, React external, gzip level 9. Each figure includes about 8.4 KB gzip of shared helpers (`tailwind-merge`, `cva`, `clsx`) that a project pays once.

| Component | gzip | Component | gzip |
| --- | ---: | --- | ---: |
| Menubar | 36.2 KB | Dropdown Menu | 36.1 KB |
| Select | 35.7 KB | Tooltip | 25.0 KB |
| Dialog | 20.6 KB | Drawer | 20.7 KB |
| Navigation Menu | 18.1 KB | Toast | 16.8 KB |
| Radio Group | 14.7 KB | Checkbox | 13.7 KB |
| Tabs | 13.9 KB | Switch | 11.7 KB |
| Button | 10.4 KB | Input | 9.0 KB |
| Skeleton | 8.8 KB | Icon | 8.4 KB |

Whole `@kharbasha/ui` index: 278 KB minified, 87.3 KB gzip. Tree-shaking works: `import { Button } from` the index bundles to 31.22 KB minified, identical to importing the component file directly. A clean Vite app with Button, Dialog, Select and providers ships 106 KB gzip JS including React and 8.1 KB gzip CSS.

Lighthouse 13.9 (local production build):

| Page | Mode | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Mobile | 96 | 100 | 100 | 100 | 0.8 s | 210 ms | 0 |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 ms | 0 |
| Select | Mobile | 91 | 100 | 100 | 100 | 0.8 s | 370 ms | 0 |
| Select | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 10 ms | 0 |

Fixed during QA: CLS was 0.197 (home) and 0.297 (component pages). Late Latin fonts reflowed the hero, and the responsive `Sidebar` rendered open on the server and collapsed after hydration on phones. The Sidebar now hides its content below `paper-900` in CSS until the media query is read, and the docs site preloads its Latin fonts from `/fonts`.

### Clean installs (FR-190, FR-191, FR-195)

Fresh projects outside the repository: `create-next-app` (Next.js 16.5.3, React 19.3, Tailwind 4.3, Turbopack) and `create-vite` (Vite 8.4, React 19.3, TypeScript 7.1).

| Step | Next.js | Vite |
| --- | --- | --- |
| `npm install -D kharbasha-0.1.0.tgz` | ✅ | ✅ |
| `npx kharbasha init` | ✅ 16 files | ✅ 16 files |
| `npx kharbasha add button dialog select` | ✅ 10 files, Spinner and Icon resolved | ✅ same |
| Tailwind plugin per the guide | preinstalled | `@tailwindcss/vite` added |
| Production build | ✅ | ✅ |
| Paper theme, fonts, dark mode persisted on reload, RTL, Dialog, Select | ✅ | ✅ |
| axe / console errors | 0 / 0 | 0 / 0 |

Notes: the CLI does not add the bundler's Tailwind plugin; the Getting started guide documents that step. English loading text inside an RTL button places the ellipsis by bidi rules (`…Saving`); use localized text.

## Dark themes (2026-12-22)

Run on `dev` before release 0.2.0. Playwright 1.63 with Chromium, Firefox 155 and WebKit 26.6.

| Check | Result |
| --- | --- |
| axe WCAG A/AA, 42 pages in light and all four dark themes, alternating LTR and RTL at 1280 | 210 page checks per engine, 630 in total, 0 violations |
| `/themes` with a custom theme at 360, 768, 1000 and 1280, LTR and RTL | 0 violations, no horizontal overflow |
| Dialog open and button hover in all four themes, three engines | 0 violations |
| Menu and Select open in all four themes, three engines | No contrast violations. axe reports `aria-hidden-focus` in every engine: Radix hides the page behind the open menu while it traps focus |
| Theme choice across pages, reload and tabs, first paint with app scripts blocked | ✅ |
| JSON exported from `/themes`, applied with `kharbasha theme ./t.json` | Five sampled tokens identical to the site |
| Real 0.1.0 install with every component, upgraded with `kharbasha theme` | 0 color contrast violations in four themes. Hover and open menus not audited |
| Packed CLI in a new Vite project: `init --theme chalkboard`, then `theme mulberry` | Computed background changed to each theme's paper |

Unit tests: 96 UI, 22 token, 17 CLI and 6 docs.

### Packed 0.2.0 in new projects

New Next.js 16 and Vite projects with `kharbasha-0.2.0.tgz`: `init --theme chalkboard`, `add button dialog select`, `theme mulberry`, then a production build. Checked in Chromium, Firefox and WebKit.

| Check | Next.js | Vite |
| --- | --- | --- |
| Theme applied and kept on reload | ✅ | ✅ |
| Dialog and Select by keyboard | ✅ | ✅ |
| axe in light and dark / console errors | 0 / 0 | 0 / 0 |
| Installed `zod` | 4.6.7 | 4.6.7 |

`theme charcoal` also ran without errors on a project created by the published 0.1.0.

## Library update for 0.2.1 (2026-12-22)

`radix-ui` 1.9.1, `lucide-react` 1.94.0, `tailwindcss` 4.3.5, `react-hook-form` 7.94.0 and `tailwind-merge` 3.7.3, in Chromium, Firefox and WebKit unless noted.

| Check | Result |
| --- | --- |
| axe WCAG A/AA, 42 pages in light and four dark themes, alternating LTR and RTL | 210 checks per engine, 0 violations |
| Keyboard use of 14 interactive components, LTR and RTL | 166 of 166 assertions per engine |
| 92 screenshot pairs against the live 0.2.0 site (Chromium) | No layout change. Three icons redrawn: `PenTool`, `CircleCheck` and `Dot` |
| Every component in new Next.js and Vite projects, production build | ✅ |
| Every component added to a project created by the published 0.2.0, which keeps its older libraries | ✅ |
| Avatar with a working and a broken image | Image shown, fallback shown |

axe still reports `aria-hidden-focus` while a Select is open, with the old and the new Radix. WebKit stopped twice during the page sweep under load. A full rerun and 84 extra page loads passed, and the cause was not found. Touch, screen readers and real Safari were not tested.
