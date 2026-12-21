# Nibfolio · Delivery plan

**Current gate — phase 0, owner review.** All implementation items are open. The requirement ledger below covers 45 P0 and 55 P1 functional rows plus four non-functional rows. The source brief remains unchanged.

## 0 · Discovery

- [x] Read the full requirements and design guide. Compare deployed HTML and CSS with the reference.
- [x] Separate planning, visual inventory and gap review in Git worktrees.
- [x] Inventory visual roles, screen sizes, states and motion. Audit candidate light colors.
- [x] Map component gaps and record conflicts in DECISIONS.md.
- [x] Verify private GitHub origin and remote branches.
- [ ] Obtain owner sign-off on missing designs, Arabic typography, theme derivation and distribution decisions.

## Delivery gates

Run `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` at each implementation phase. Record commit, commands, results and exceptions here. Stop on failure. Phase 0 is documentation only.

1. **Foundations.** Create pnpm workspaces and Turborepo with packages/tokens, packages/ui, packages/cli, registry and apps/docs. Build CSS and JSON from one source, link Tailwind v4 via @theme, check parity, contrast and pre-paint theme selection. Verify persisted and system modes, SSR hydration and root direction. Include FR-040 and FR-053 early.
2. **P0 components.** Establish React 19 strict types, Radix, CVA, cn, Lucide and logical styling. For every named component, check all applicable FR-030 states, native props, refs, state control, keyboard, axe, both themes and directions. Include a real example and props table. Check off each named component in its own commit. Close the P0 gate only when all P0 requirements pass.
3. **P1 kit.** Complete remaining components and Field using the same checks. Sequence prerequisites before consumers, including Popover and Command before Combobox. Exercise nested overlays, forms, translation, gestures and CLI installs on fresh projects. Reconcile dependency graphs and versioning.
4. **Documentation.** Build apps/docs with Next.js App Router and MDX using only kit UI. Provide a live hero, install copy action, features, Getting Started, Foundations, a route per component and empty Blocks. Import real examples for Preview and Code. Include CLI and manual setup, all states, recipes, props, keys and accessibility notes. Add global theme and direction controls, Command search, sidebar, contents, previous/next, metadata, Open Graph, sitemap and the requested Markdown index.
5. **Release review.** Run all four commands from a clean checkout. Scan component source for hex, literal spacing, arbitrary utilities and physical directions. Compare with reference at desktop and mobile sizes across both themes and directions. Record differences, keyboard checks, reduced motion, browser coverage, unresolved IDs and reasons. Merge dev into main only after this gate passes.

## Requirement ledger

### P0

- [ ] FR-001 · Phase 1 · Define semantic color tokens: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, each with a matching `-foreground` pair.
- [ ] FR-002 · Phase 1 · Define status colors: `success`, `warning`, `info`, `error`.
- [ ] FR-003 · Phase 1 · Define a typography scale (sizes, weights, line-heights) with fonts that support **Arabic and Latin**.
- [ ] FR-004 · Phase 1 · Define a spacing scale (4px base), radius scale, and shadow scale.
- [ ] FR-005 · Phase 1 · Define a z-index scale: `dropdown < sticky < overlay < modal < popover < toast`.
- [ ] FR-006 · Phase 1 · Define breakpoints and motion tokens (durations, easing curves).
- [ ] FR-007 · Phase 1 · Expose all tokens as **CSS variables** and map them into the Tailwind config.
- [ ] FR-010 · Phase 1 · Support Light, Dark, and System (`prefers-color-scheme`) modes.
- [ ] FR-011 · Phase 1 · Switch themes at runtime **without flash of incorrect theme** (FOUC) on first load.
- [ ] FR-012 · Phase 1 · Persist the user's theme choice.
- [ ] FR-020 · Phase 2 · Every component supports `variant` and `size` props via a variants utility (e.g. `cva`).
- [ ] FR-021 · Phase 2 · Every component accepts `className`, merged safely with a `cn()` helper (`clsx` + `tailwind-merge`).
- [ ] FR-022 · Phase 2 · Every component forwards `ref` and spreads native HTML props.
- [ ] FR-023 · Phase 2 · Support the `asChild` / Slot pattern to change the rendered element.
- [ ] FR-024 · Phase 2 · Stateful components support both **controlled** (`value` + `onValueChange`) and **uncontrolled** (`defaultValue`) modes; same for `open` / `checked`.
- [ ] FR-025 · Phase 2 · Expose `data-state`, `data-disabled`, `data-orientation` attributes for styling.
- [ ] FR-026 · Phase 2 · Use compound components where applicable (`Dialog.Trigger`, `Dialog.Content`).
- [ ] FR-027 · Phase 2 · Consistent naming for props and events across the whole kit.
- [ ] FR-030 · Phase 2 · Every interactive component styles: default, hover, **focus-visible**, active, disabled, loading, invalid, read-only, selected, checked, indeterminate (where applicable).
- [ ] FR-040 · Phase 1 · Provide a `DirectionProvider` / `dir` prop at app level.
- [ ] FR-041 · Phase 2 · Use **logical properties only** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`); no `ml-`/`mr-`/`left`/`right`.
- [ ] FR-042 · Phase 2 · Automatically mirror directional icons (arrows, chevrons).
- [ ] FR-043 · Phase 2 · Verify correct alignment of Arabic text with icons and controls.
- [ ] FR-050 · Phase 2 · Build interactive components on accessible primitives (e.g. Radix UI / React Aria) with correct WAI-ARIA roles.
- [ ] FR-051 · Phase 2 · Full keyboard support: Tab, Arrow keys, Home/End, Enter, Space, Esc.
- [ ] FR-052 · Phase 2 · Visible focus ring on all focusable elements.
- [ ] FR-053 · Phase 1 · Color contrast meets **WCAG 2.1 AA** for all token pairs.
- [ ] FR-054 · Phase 2 · Respect `prefers-reduced-motion`.
- [ ] FR-060 · Phase 2 · Button (variants, sizes, loading state, icon support)
- [ ] FR-061 · Phase 2 · Input, Textarea, Label
- [ ] FR-062 · Phase 2 · Checkbox, Radio Group, Switch
- [ ] FR-063 · Phase 2 · Select
- [ ] FR-064 · Phase 2 · Card
- [ ] FR-065 · Phase 2 · Badge, Avatar
- [ ] FR-066 · Phase 2 · Separator
- [ ] FR-067 · Phase 2 · Dialog
- [ ] FR-068 · Phase 2 · Dropdown Menu
- [ ] FR-069 · Phase 2 · Tooltip
- [ ] FR-070 · Phase 2 · Tabs
- [ ] FR-071 · Phase 2 · Toast
- [ ] FR-072 · Phase 2 · Skeleton, Spinner
- [ ] FR-080 · Phase 2 · Integrate one icon library (e.g. Lucide) with consistent sizing and stroke width.
- [ ] FR-081 · Phase 2 · Icons inherit color via `currentColor`.
- [ ] FR-090 · Phase 2 · Each component has a usage example and a props table.
- [ ] FR-091 · Phase 2 · Full TypeScript types for all components.
- [ ] NFR-01 · SSR / React Server Components compatible; `"use client"` only where needed.
- [ ] NFR-02 · Visual consistency: every component uses tokens, no hardcoded values.

### P1

- [ ] FR-100 · Phase 3 · Combobox (searchable; multi-select optional)
- [ ] FR-101 · Phase 3 · Slider
- [ ] FR-102 · Phase 3 · Toggle, Toggle Group
- [ ] FR-103 · Phase 3 · Input OTP
- [ ] FR-104 · Phase 3 · Calendar, Date Picker, Date Range Picker
- [ ] FR-105 · Phase 3 · Button Group, Icon Button
- [ ] FR-106 · Phase 3 · File Upload / Dropzone (drag & drop, paste, preview, remove)
- [ ] FR-110 · Phase 3 · Table (basic)
- [ ] FR-111 · Phase 3 · Alert
- [ ] FR-112 · Phase 3 · Progress
- [ ] FR-113 · Phase 3 · Typography components, Kbd
- [ ] FR-114 · Phase 3 · Empty State
- [ ] FR-120 · Phase 3 · Alert Dialog
- [ ] FR-121 · Phase 3 · Sheet (side panel), Drawer (mobile bottom sheet)
- [ ] FR-122 · Phase 3 · Popover, Hover Card
- [ ] FR-123 · Phase 3 · Context Menu, Menubar
- [ ] FR-130 · Phase 3 · Breadcrumb, Pagination
- [ ] FR-131 · Phase 3 · Navigation Menu
- [ ] FR-132 · Phase 3 · Sidebar (collapsible, responsive)
- [ ] FR-133 · Phase 3 · Accordion, Collapsible
- [ ] FR-134 · Phase 3 · Command (⌘K palette)
- [ ] FR-135 · Phase 3 · Scroll Area, Aspect Ratio, Resizable
- [ ] FR-140 · Phase 3 · Render overlays through a **Portal**.
- [ ] FR-141 · Phase 3 · Smart positioning with collision detection and auto-flip.
- [ ] FR-142 · Phase 3 · **Focus trap** inside modals; restore focus to trigger on close.
- [ ] FR-143 · Phase 3 · Lock page scroll while a modal is open.
- [ ] FR-144 · Phase 3 · Close on Esc and outside click (configurable).
- [ ] FR-145 · Phase 3 · Support nested overlays (dialog in dialog, submenus).
- [ ] FR-146 · Phase 3 · Enter/exit animations that don't break unmounting.
- [ ] FR-150 · Phase 3 · Roving tabindex and typeahead in menus and lists.
- [ ] FR-151 · Phase 3 · Label/description/error linked via `aria-describedby` and `aria-invalid`.
- [ ] FR-152 · Phase 3 · Live regions announce toasts and async status.
- [ ] FR-153 · Phase 3 · Minimum 44×44px touch targets on mobile.
- [ ] FR-160 · Phase 3 · Unified `Field` wrapper: label, description, error message, required indicator.
- [ ] FR-161 · Phase 3 · Integration with React Hook Form (and/or TanStack Form) and schema validation (Zod).
- [ ] FR-162 · Phase 3 · Custom inputs (Select, Combobox, Switch) support native `name` + hidden inputs for plain `<form>` and Server Actions.
- [ ] FR-163 · Phase 3 · Support form reset and default values.
- [ ] FR-170 · Phase 3 · All built-in strings (Close, Next, No results…) are translatable.
- [ ] FR-171 · Phase 3 · Locale-aware date and number formatting (Calendar, Date Picker).
- [ ] FR-180 · Phase 3 · All components work on mobile, tablet, desktop.
- [ ] FR-181 · Phase 3 · Adaptive patterns: Dialog → Drawer on mobile; Sidebar collapses.
- [ ] FR-182 · Phase 3 · Touch & swipe support (Drawer, Carousel).
- [ ] FR-190 · Phase 3 · CLI `init`: sets up tokens, `cn` util, Tailwind config, and config file.
- [ ] FR-191 · Phase 3 · CLI `add <component>`: copies source into the project.
- [ ] FR-192 · Phase 3 · Registry (JSON) describing each component: files, dependencies, registry dependencies.
- [ ] FR-193 · Phase 3 · Automatic resolution of inter-component dependencies (e.g. Combobox → Popover + Command).
- [ ] FR-194 · Phase 3 · Config file (`components.json`): path aliases, style, base color, CSS variables on/off, RTL on/off.
- [ ] FR-195 · Phase 3 · Compatible with Next.js (App Router), Vite, Remix; Tailwind v4.
- [ ] FR-200 · Phase 4 · Live examples for each component with copy-code button.
- [ ] FR-201 · Phase 4 · Props table, common recipes, keyboard shortcuts, a11y notes.
- [ ] FR-202 · Phase 4 · Tokens/colors reference page.
- [ ] FR-203 · Phase 4 · Docs site itself supports Light/Dark and LTR/RTL toggles.
- [ ] FR-210 · Phase 3 · Unit tests for component behavior.
- [ ] FR-211 · Phase 3 · Automated accessibility tests (axe).
- [ ] FR-212 · Phase 3 · Semantic versioning + changelog.
- [ ] NFR-03 · Tree-shakable, small bundle; avoid unnecessary re-renders.
- [ ] NFR-04 · Supports the latest two versions of major browsers.

## Separate component commits

- [ ] P0 · Button
- [ ] P0 · Input
- [ ] P0 · Textarea
- [ ] P0 · Label
- [ ] P0 · Checkbox
- [ ] P0 · Radio Group
- [ ] P0 · Switch
- [ ] P0 · Select
- [ ] P0 · Card
- [ ] P0 · Badge
- [ ] P0 · Avatar
- [ ] P0 · Separator
- [ ] P0 · Dialog
- [ ] P0 · Dropdown Menu
- [ ] P0 · Tooltip
- [ ] P0 · Tabs
- [ ] P0 · Toast
- [ ] P0 · Skeleton
- [ ] P0 · Spinner
- [ ] P1 · Combobox
- [ ] P1 · Slider
- [ ] P1 · Toggle
- [ ] P1 · Toggle Group
- [ ] P1 · Input OTP
- [ ] P1 · Calendar
- [ ] P1 · Date Picker
- [ ] P1 · Date Range Picker
- [ ] P1 · Button Group
- [ ] P1 · Icon Button
- [ ] P1 · File Upload / Dropzone
- [ ] P1 · Table
- [ ] P1 · Alert
- [ ] P1 · Progress
- [ ] P1 · Typography
- [ ] P1 · Kbd
- [ ] P1 · Empty State
- [ ] P1 · Alert Dialog
- [ ] P1 · Sheet
- [ ] P1 · Drawer
- [ ] P1 · Popover
- [ ] P1 · Hover Card
- [ ] P1 · Context Menu
- [ ] P1 · Menubar
- [ ] P1 · Breadcrumb
- [ ] P1 · Pagination
- [ ] P1 · Navigation Menu
- [ ] P1 · Sidebar
- [ ] P1 · Accordion
- [ ] P1 · Collapsible
- [ ] P1 · Command
- [ ] P1 · Scroll Area
- [ ] P1 · Aspect Ratio
- [ ] P1 · Resizable
- [ ] P1 · Field
