# Kharbasha · Delivery plan

**Approved release scope** · all 19 P0 and 22 P1 components (41 in total, updated 24 December 2026). The owner approved designs for the remaining 17 P1 items on 24 December 2026; they ship in five batches (DECISIONS 24). For mixed rows, check off only the approved subset. The requirement ledger below covers 45 P0 and 55 P1 functional rows plus four non-functional rows. The source brief remains unchanged.

## 0 · Discovery

- [x] Read the full requirements and design guide. Compare deployed HTML and CSS with the reference.
- [x] Separate planning, visual inventory and gap review in Git worktrees.
- [x] Inventory visual roles, screen sizes, states and motion. Audit candidate light colors.
- [x] Map component gaps and record conflicts in DECISIONS.md.
- [x] Verify private GitHub origin and remote branches.
- [x] Obtain owner sign-off on missing designs, Arabic typography, theme derivation and distribution decisions.

## Delivery gates

Run `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` at each implementation phase. Record commit, commands, results and exceptions here. Stop on failure. Phase 0 is documentation only.

1. **Foundations.** Create pnpm workspaces and Turborepo with packages/tokens, packages/ui, packages/cli, registry and apps/docs. Build CSS and JSON from one source, link Tailwind v4 via @theme, check parity, contrast and pre-paint theme selection. Verify persisted and system modes, SSR hydration and root direction. Include FR-040 and FR-053 early.
2. **P0 components.** Establish React 19 strict types, Radix, CVA, cn, Lucide and logical styling. For every named component, check all applicable FR-030 states, native props, refs, state control, keyboard, axe, both themes and directions. Include a real example and props table. Check off each named component in its own commit. Close the P0 gate only when all P0 requirements pass.
3. **P1 kit.** Complete approved P1 components using the same checks. Sequence prerequisites before consumers, including Popover and Command before Combobox. Exercise nested overlays, forms, translation, gestures and CLI installs on fresh projects. Reconcile dependency graphs and versioning.
4. **Documentation.** Build apps/docs with Next.js App Router and MDX using only kit UI. Provide a live hero, install copy action, features, Getting Started, Foundations, a route per component and empty Blocks. Import real examples for Preview and Code. Include CLI and manual setup, all states, recipes, props, keys and accessibility notes. Add global theme and direction controls, native search until Command is approved, sidebar, contents, previous/next, metadata, Open Graph, sitemap and the requested Markdown index.
5. **Release review.** Run all four commands from a clean checkout. Scan component source for hex, literal spacing, arbitrary utilities and physical directions. Compare with reference at desktop and mobile sizes across both themes and directions. Record differences, keyboard checks, reduced motion, browser coverage, unresolved IDs and reasons. Merge dev into main only after this gate passes.

## Requirement ledger

### P0

- [x] FR-001 · Phase 1 · Define semantic color tokens: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, each with a matching `-foreground` pair.
- [x] FR-002 · Phase 1 · Define status colors: `success`, `warning`, `info`, `error`.
- [x] FR-003 · Phase 1 · Define a typography scale (sizes, weights, line-heights) with fonts that support **Arabic and Latin**.
- [x] FR-004 · Phase 1 · Define a spacing scale (4px base), radius scale, and shadow scale.
- [x] FR-005 · Phase 1 · Define a z-index scale: `dropdown < sticky < overlay < modal < popover < toast`.
- [x] FR-006 · Phase 1 · Define breakpoints and motion tokens (durations, easing curves).
- [x] FR-007 · Phase 1 · Expose all tokens as **CSS variables** and map them into the Tailwind config.
- [x] FR-010 · Phase 1 · Support Light, Dark, and System (`prefers-color-scheme`) modes.
- [x] FR-011 · Phase 1 · Switch themes at runtime **without flash of incorrect theme** (FOUC) on first load.
- [x] FR-012 · Phase 1 · Persist the user's theme choice.
- [x] FR-020 · Phase 2 · Every component supports `variant` and `size` props via a variants utility (e.g. `cva`).
- [x] FR-021 · Phase 2 · Every component accepts `className`, merged safely with a `cn()` helper (`clsx` + `tailwind-merge`).
- [x] FR-022 · Phase 2 · Every component forwards `ref` and spreads native HTML props.
- [x] FR-023 · Phase 2 · Support the `asChild` / Slot pattern to change the rendered element.
- [x] FR-024 · Phase 2 · Stateful components support both **controlled** (`value` + `onValueChange`) and **uncontrolled** (`defaultValue`) modes; same for `open` / `checked`.
- [x] FR-025 · Phase 2 · Expose `data-state`, `data-disabled`, `data-orientation` attributes for styling.
- [x] FR-026 · Phase 2 · Use compound components where applicable (`Dialog.Trigger`, `Dialog.Content`).
- [x] FR-027 · Phase 2 · Consistent naming for props and events across the whole kit.
- [x] FR-030 · Phase 2 · Every interactive component styles: default, hover, **focus-visible**, active, disabled, loading, invalid, read-only, selected, checked, indeterminate (where applicable).
- [x] FR-040 · Phase 1 · Provide a `DirectionProvider` / `dir` prop at app level.
- [x] FR-041 · Phase 2 · Use **logical properties only** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`); no `ml-`/`mr-`/`left`/`right`.
- [x] FR-042 · Phase 2 · Automatically mirror directional icons (arrows, chevrons).
- [x] FR-043 · Phase 2 · Verify correct alignment of Arabic text with icons and controls.
- [x] FR-050 · Phase 2 · Build interactive components on accessible primitives (e.g. Radix UI / React Aria) with correct WAI-ARIA roles.
- [x] FR-051 · Phase 2 · Full keyboard support: Tab, Arrow keys, Home/End, Enter, Space, Esc.
- [x] FR-052 · Phase 2 · Visible focus ring on all focusable elements.
- [x] FR-053 · Phase 1 · Color contrast meets **WCAG 2.1 AA** for all token pairs.
- [x] FR-054 · Phase 2 · Respect `prefers-reduced-motion`.
- [x] FR-060 · Phase 2 · Button (variants, sizes, loading state, icon support)
- [x] FR-061 · Phase 2 · Input, Textarea, Label
- [x] FR-062 · Phase 2 · Checkbox, Radio Group, Switch
- [x] FR-063 · Phase 2 · Select
- [x] FR-064 · Phase 2 · Card
- [x] FR-065 · Phase 2 · Badge, Avatar
- [x] FR-066 · Phase 2 · Separator
- [x] FR-067 · Phase 2 · Dialog
- [x] FR-068 · Phase 2 · Dropdown Menu
- [x] FR-069 · Phase 2 · Tooltip
- [x] FR-070 · Phase 2 · Tabs
- [x] FR-071 · Phase 2 · Toast
- [x] FR-072 · Phase 2 · Skeleton, Spinner
- [x] FR-080 · Phase 2 · Integrate one icon library (e.g. Lucide) with consistent sizing and stroke width.
- [x] FR-081 · Phase 2 · Icons inherit color via `currentColor`.
- [x] FR-090 · Phase 2 · Each component has a usage example and a props table.
- [x] FR-091 · Phase 2 · Full TypeScript types for all components.
- [x] NFR-01 · SSR / React Server Components compatible; `"use client"` only where needed.
- [x] NFR-02 · Visual consistency: every component uses tokens, no hardcoded values.

### P1

- [ ] FR-100 · Phase 3 · Combobox (searchable; multi-select optional) · Deferred Combobox
- [ ] FR-101 · Phase 3 · Slider · Deferred Slider
- [x] FR-102 · Phase 3 · Toggle, Toggle Group
- [x] FR-103 · Phase 3 · Input OTP
- [ ] FR-104 · Phase 3 · Calendar, Date Picker, Date Range Picker · Deferred Calendar · Deferred Date Picker · Deferred Date Range Picker
- [x] FR-105 · Phase 3 · Button Group, Icon Button
- [ ] FR-106 · Phase 3 · File Upload / Dropzone (drag & drop, paste, preview, remove) · Deferred File Upload / Dropzone
- [x] FR-110 · Phase 3 · Table (basic)
- [x] FR-111 · Phase 3 · Alert
- [x] FR-112 · Phase 3 · Progress
- [x] FR-113 · Phase 3 · Typography components, Kbd
- [x] FR-114 · Phase 3 · Empty State
- [ ] FR-120 · Phase 3 · Alert Dialog · Deferred Alert Dialog
- [x] FR-121 · Phase 3 · Sheet (side panel), Drawer (mobile bottom sheet) · Deferred Sheet
- [ ] FR-122 · Phase 3 · Popover, Hover Card · Deferred Popover · Deferred Hover Card
- [x] FR-123 · Phase 3 · Context Menu, Menubar · Deferred Context Menu
- [x] FR-130 · Phase 3 · Breadcrumb, Pagination
- [x] FR-131 · Phase 3 · Navigation Menu
- [x] FR-132 · Phase 3 · Sidebar (collapsible, responsive)
- [x] FR-133 · Phase 3 · Accordion, Collapsible
- [ ] FR-134 · Phase 3 · Command (⌘K palette) · Deferred Command
- [x] FR-135 · Phase 3 · Scroll Area, Aspect Ratio, Resizable · Deferred Resizable
- [x] FR-140 · Phase 3 · Render overlays through a **Portal**.
- [x] FR-141 · Phase 3 · Smart positioning with collision detection and auto-flip.
- [x] FR-142 · Phase 3 · **Focus trap** inside modals; restore focus to trigger on close.
- [x] FR-143 · Phase 3 · Lock page scroll while a modal is open.
- [x] FR-144 · Phase 3 · Close on Esc and outside click (configurable).
- [x] FR-145 · Phase 3 · Support nested overlays (dialog in dialog, submenus).
- [x] FR-146 · Phase 3 · Enter/exit animations that don't break unmounting.
- [x] FR-150 · Phase 3 · Roving tabindex and typeahead in menus and lists.
- [x] FR-151 · Phase 3 · Label/description/error linked via `aria-describedby` and `aria-invalid`.
- [x] FR-152 · Phase 3 · Live regions announce toasts and async status.
- [x] FR-153 · Phase 3 · Minimum 44×44px touch targets on mobile.
- [x] FR-160 · Phase 3 · Unified `Field` wrapper: label, description, error message, required indicator.
- [x] FR-161 · Phase 3 · Integration with React Hook Form (and/or TanStack Form) and schema validation (Zod).
- [ ] FR-162 · Phase 3 · Custom inputs (Select, Combobox, Switch) support native `name` + hidden inputs for plain `<form>` and Server Actions. · Deferred with Select, Combobox and Switch per owner
- [x] FR-163 · Phase 3 · Support form reset and default values.
- [x] FR-170 · Phase 3 · All built-in strings (Close, Next, No results…) are translatable.
- [x] FR-171 · Phase 3 · Locale-aware date and number formatting (Calendar, Date Picker).
- [x] FR-180 · Phase 3 · All components work on mobile, tablet, desktop.
- [x] FR-181 · Phase 3 · Adaptive patterns: Dialog → Drawer on mobile; Sidebar collapses.
- [x] FR-182 · Phase 3 · Touch & swipe support (Drawer, Carousel).
- [x] FR-190 · Phase 3 · CLI `init`: sets up tokens, `cn` util, Tailwind config, and config file.
- [x] FR-191 · Phase 3 · CLI `add <component>`: copies source into the project.
- [x] FR-192 · Phase 3 · Registry (JSON) describing each component: files, dependencies, registry dependencies.
- [x] FR-193 · Phase 3 · Automatic resolution of inter-component dependencies (e.g. Combobox → Popover + Command).
- [x] FR-194 · Phase 3 · Config file (`components.json`): path aliases, style, base color, CSS variables on/off, RTL on/off.
- [x] FR-195 · Phase 3 · Compatible with Next.js (App Router), Vite, Remix; Tailwind v4.
- [x] FR-200 · Phase 4 · Live examples for each component with copy-code button.
- [x] FR-201 · Phase 4 · Props table, common recipes, keyboard shortcuts, a11y notes.
- [x] FR-202 · Phase 4 · Tokens/colors reference page.
- [x] FR-203 · Phase 4 · Docs site itself supports Light/Dark and LTR/RTL toggles.
- [x] FR-210 · Phase 3 · Unit tests for component behavior.
- [x] FR-211 · Phase 3 · Automated accessibility tests (axe).
- [x] FR-212 · Phase 3 · Semantic versioning + changelog.
- [ ] NFR-03 · Tree-shakable, small bundle; avoid unnecessary re-renders. · Deferred profiling and bundle budget, see QA.md
- [ ] NFR-04 · Supports the latest two versions of major browsers. · Deferred beyond Chromium pending cross-browser runs, see QA.md

## Separate component commits

- [x] P0 · Button
- [x] P0 · Input
- Deferred P0 · Textarea (owner deferred missing reference)
- Deferred P0 · Label (owner deferred missing reference)
- Deferred P0 · Checkbox (owner deferred missing reference)
- Deferred P0 · Radio Group (owner deferred missing reference)
- Deferred P0 · Switch (owner deferred missing reference)
- Deferred P0 · Select (owner deferred missing reference)
- [x] P0 · Card
- [x] P0 · Badge
- [x] P0 · Avatar
- [x] P0 · Separator
- [x] P0 · Dialog
- Deferred P0 · Dropdown Menu (owner deferred missing reference)
- [x] P0 · Tooltip
- [x] P0 · Tabs
- [x] P0 · Toast
- Deferred P0 · Skeleton (owner deferred missing reference)
- Deferred P0 · Spinner (owner deferred missing reference)
- Deferred P1 · Combobox (owner deferred missing reference)
- Deferred P1 · Slider (owner deferred missing reference)
- [x] P1 · Toggle (design approved 24 December 2026, batch 1)
- [x] P1 · Toggle Group
- [x] P1 · Input OTP
- Deferred P1 · Calendar (owner deferred missing reference)
- Deferred P1 · Date Picker (owner deferred missing reference)
- Deferred P1 · Date Range Picker (owner deferred missing reference)
- [x] P1 · Button Group
- [x] P1 · Icon Button
- Deferred P1 · File Upload / Dropzone (owner deferred missing reference)
- [x] P1 · Table
- [x] P1 · Alert
- [x] P1 · Progress
- [x] P1 · Typography
- [x] P1 · Kbd
- [x] P1 · Empty State (design approved 24 December 2026, batch 1)
- Deferred P1 · Alert Dialog (owner deferred missing reference)
- Deferred P1 · Sheet (owner deferred missing reference)
- [x] P1 · Drawer
- Deferred P1 · Popover (owner deferred missing reference)
- Deferred P1 · Hover Card (owner deferred missing reference)
- Deferred P1 · Context Menu (owner deferred missing reference)
- [x] P1 · Menubar
- [x] P1 · Breadcrumb
- [x] P1 · Pagination (design approved 24 December 2026, batch 1)
- [x] P1 · Navigation Menu
- [x] P1 · Sidebar
- [x] P1 · Accordion
- [x] P1 · Collapsible
- Deferred P1 · Command (owner deferred missing reference)
- [x] P1 · Scroll Area
- [x] P1 · Aspect Ratio
- Deferred P1 · Resizable (owner deferred missing reference)
- [x] P1 · Field (design approved 24 December 2026, batch 1)

## Approved P0 verification

All four pnpm commands passed. The suite contains 7 token checks and 34 UI tests. A Chromium fixture covering the ten approved controls had no reported axe violations at 360px Arabic RTL and 1300px English LTR in each theme. Enter and Escape opened and dismissed the dialog. Directional glyphs flipped only for RTL. This smoke test does not cover every state or browser. FR-061 covers Input only. Remaining P0 rows are deferred by the owner.

## Phase 3 gate

Typecheck, lint, tests and build passed for the three workspace packages. All 18 approved P1 items are present. The registry contains the base, an icon helper and 28 named components. CLI tests cover fixture layouts. No public npm deployment. FR-162's named controls are deferred. OTP and Toggle Group participate in forms. FR-182 covers Drawer only. Full browser coverage is tracked separately.

## Phases 4 and 5

FR-200 through FR-203 are implemented for the 28 approved components. Documentation includes MDX guides, imported previews, generated search, Open Graph, sitemap and llms.txt. See [QA.md](QA.md) for the separate worktree review and contact points for further testing. All four root commands passed with 83 tests. The preview remains on dev pending NFR-03 profiling, NFR-04 browser coverage and clean installation verification. Every unchecked component entry is deferred for missing design by owner decision. No P2 or P3 components are included.

## Handover review · 21 December 2026 (Claude Code)

- [x] Task 0 · `CLAUDE.md` created with context, approved decisions, fixed rules and commands.
- [x] Task 1 · Independent review in [REVIEW.md](REVIEW.md). typecheck, lint, test (83/83) and build pass. axe 0 violations in 128 Chromium snapshots. gitleaks 0 across dev, main and the worktree bundle.
- [x] Owner approved the fix plan. P0 gate **closed**: Label, Textarea (FR-061), Checkbox, Radio Group, Switch (FR-062), Select (FR-063), Dropdown Menu (FR-068), Skeleton, Spinner (FR-072) built with tests, examples, docs and registry entries. Button loading now shows a decorative Spinner (FR-060).
- [x] Task 2 fixes: `.gitignore` tarballs, one `kh-` class prefix, a style check for un-imported stylesheets, Dialog focus-trap and overlay tests, Tabs End, second tests for five single-test components, visible dark offset shadow (3:1) guarded by a token test, RTL isolation for the hero note.
- [x] Checks after Task 2: typecheck, lint, build pass. Tests 94 Vitest + 7 tokens + 7 CLI + 1 docs = 109 pass. axe 0 violations on all 37 component pages (Chromium, light LTR and dark RTL).
- [x] Task 3: Vercel project `kharbasha-docs`. Previews protected (Standard Protection), production from `main` (PR #1 merged), domain `kharbasha.ahmadhatem.dev` added and waiting for the owner's Cloudflare DNS record.
- [x] Task 4 (NFR-03, NFR-04, FR-190–195): Chromium, Firefox and WebKit each 164 axe snapshots with 0 violations and 5/5 keyboard checks. Lighthouse desktop 100 in all categories, mobile performance 96 and 91, CLS 0. Clean Next.js and Vite installs build and render with theme and RTL. Fixed the WebKit Icon attribute error and the layout shift. Details in QA.md.
- [x] Task 5 (release prep, nothing published): README rewritten with the name, install steps, docs link and screenshots; CHANGELOG for 0.1.0; license, author, repository, homepage and bugs in every package.json; `publint` passes; the CLI tarball holds 4 files and 39 registry entries (37.6 KB) with no `handoff/`, tests or env files. Public release steps and their approvals are listed in RELEASE.md. Release PR #2 merged into main with the owner's approval (`4b41c59`); the production deployment is READY. License: MIT.
- [x] npm release: `kharbasha@0.1.0` published on 21 December 2026 from tag `v0.1.0` (`f71e60c`) by `release.yml`, with SLSA provenance. Verified with `npx kharbasha@0.1.0` in new Next.js and Vite projects (build, theme, RTL, Dialog, Select, axe 0). Remaining: Trusted Publishing and token removal, dev → main for the site copy, GitHub Release, public repository. Update 22 December 2026: the owner turned on npm Trusted Publishing, required 2FA with tokens disallowed and deleted the npm token and the `NPM_TOKEN` secret; `release.yml` now publishes through OIDC only.
