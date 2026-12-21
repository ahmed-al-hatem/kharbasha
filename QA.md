# Kharbasha private preview review

## Release boundary

The [approved inventory](GAPS.md) covers 10 P0 and 18 P1 components. The 26 missing designs remain on hold, including Command and Field. The documentation uses Dialog and Input for search. No public registry deployment or promotion to main.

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
