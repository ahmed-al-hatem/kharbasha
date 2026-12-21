# UI Kit — Requirements Specification (Prioritized)

> A shadcn/ui-style component kit: copy-into-project components built on accessible primitives, styled with Tailwind and design tokens, with first-class RTL support and prompt-based UI generation.

---

## Priority Legend

| Priority | Meaning | Release Target |
|---|---|---|
| **P0** | Foundation — nothing works without it | MVP (v0.1) |
| **P1** | Core — required for a usable public kit | v1.0 |
| **P2** | Advanced — strong differentiators, incl. AI generation MVP | v1.x |
| **P3** | Later — nice-to-have, scale & polish | v2.0+ |

**Rule of thumb:** build P0 completely before starting P1. Every later layer (theming, generation, CLI) depends on P0 tokens and API conventions being stable.

---

## Summary Roadmap

| Phase | Focus | Key Deliverables |
|---|---|---|
| **P0** | Foundations | Tokens, theming (light/dark), API conventions, RTL, a11y baseline, ~12 core components, basic docs |
| **P1** | Core kit | Full component set, overlays behavior, forms integration, CLI + registry, docs site, tests |
| **P2** | Advanced + AI | Data Table, Charts, Theme generator, AI-ready registry, prompt-to-UI MVP with preview |
| **P3** | Scale & polish | Iteration/versioning in generator, MCP server, Figma sync, blocks marketplace, analytics |

---

## P0 — Foundation (MVP)

### 1. Design Tokens

| ID | Requirement |
|---|---|
| FR-001 | Define semantic color tokens: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, each with a matching `-foreground` pair. |
| FR-002 | Define status colors: `success`, `warning`, `info`, `error`. |
| FR-003 | Define a typography scale (sizes, weights, line-heights) with fonts that support **Arabic and Latin**. |
| FR-004 | Define a spacing scale (4px base), radius scale, and shadow scale. |
| FR-005 | Define a z-index scale: `dropdown < sticky < overlay < modal < popover < toast`. |
| FR-006 | Define breakpoints and motion tokens (durations, easing curves). |
| FR-007 | Expose all tokens as **CSS variables** and map them into the Tailwind config. |

### 2. Theming Basics

| ID | Requirement |
|---|---|
| FR-010 | Support Light, Dark, and System (`prefers-color-scheme`) modes. |
| FR-011 | Switch themes at runtime **without flash of incorrect theme** (FOUC) on first load. |
| FR-012 | Persist the user's theme choice. |

### 3. Component API Conventions

| ID | Requirement |
|---|---|
| FR-020 | Every component supports `variant` and `size` props via a variants utility (e.g. `cva`). |
| FR-021 | Every component accepts `className`, merged safely with a `cn()` helper (`clsx` + `tailwind-merge`). |
| FR-022 | Every component forwards `ref` and spreads native HTML props. |
| FR-023 | Support the `asChild` / Slot pattern to change the rendered element. |
| FR-024 | Stateful components support both **controlled** (`value` + `onValueChange`) and **uncontrolled** (`defaultValue`) modes; same for `open` / `checked`. |
| FR-025 | Expose `data-state`, `data-disabled`, `data-orientation` attributes for styling. |
| FR-026 | Use compound components where applicable (`Dialog.Trigger`, `Dialog.Content`). |
| FR-027 | Consistent naming for props and events across the whole kit. |

### 4. Interactive States

| ID | Requirement |
|---|---|
| FR-030 | Every interactive component styles: default, hover, **focus-visible**, active, disabled, loading, invalid, read-only, selected, checked, indeterminate (where applicable). |

### 5. RTL Support (built-in from day one)

| ID | Requirement |
|---|---|
| FR-040 | Provide a `DirectionProvider` / `dir` prop at app level. |
| FR-041 | Use **logical properties only** (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`); no `ml-`/`mr-`/`left`/`right`. |
| FR-042 | Automatically mirror directional icons (arrows, chevrons). |
| FR-043 | Verify correct alignment of Arabic text with icons and controls. |

### 6. Accessibility Baseline

| ID | Requirement |
|---|---|
| FR-050 | Build interactive components on accessible primitives (e.g. Radix UI / React Aria) with correct WAI-ARIA roles. |
| FR-051 | Full keyboard support: Tab, Arrow keys, Home/End, Enter, Space, Esc. |
| FR-052 | Visible focus ring on all focusable elements. |
| FR-053 | Color contrast meets **WCAG 2.1 AA** for all token pairs. |
| FR-054 | Respect `prefers-reduced-motion`. |

### 7. Core Components (MVP set)

| ID | Component |
|---|---|
| FR-060 | Button (variants, sizes, loading state, icon support) |
| FR-061 | Input, Textarea, Label |
| FR-062 | Checkbox, Radio Group, Switch |
| FR-063 | Select |
| FR-064 | Card |
| FR-065 | Badge, Avatar |
| FR-066 | Separator |
| FR-067 | Dialog |
| FR-068 | Dropdown Menu |
| FR-069 | Tooltip |
| FR-070 | Tabs |
| FR-071 | Toast |
| FR-072 | Skeleton, Spinner |

### 8. Icons

| ID | Requirement |
|---|---|
| FR-080 | Integrate one icon library (e.g. Lucide) with consistent sizing and stroke width. |
| FR-081 | Icons inherit color via `currentColor`. |

### 9. Basic Documentation

| ID | Requirement |
|---|---|
| FR-090 | Each component has a usage example and a props table. |
| FR-091 | Full TypeScript types for all components. |

---

## P1 — Core Kit (v1.0)

### 10. Full Component Set

**Forms & Input**

| ID | Component |
|---|---|
| FR-100 | Combobox (searchable; multi-select optional) |
| FR-101 | Slider |
| FR-102 | Toggle, Toggle Group |
| FR-103 | Input OTP |
| FR-104 | Calendar, Date Picker, Date Range Picker |
| FR-105 | Button Group, Icon Button |
| FR-106 | File Upload / Dropzone (drag & drop, paste, preview, remove) |

**Display**

| ID | Component |
|---|---|
| FR-110 | Table (basic) |
| FR-111 | Alert |
| FR-112 | Progress |
| FR-113 | Typography components, Kbd |
| FR-114 | Empty State |

**Overlays**

| ID | Component |
|---|---|
| FR-120 | Alert Dialog |
| FR-121 | Sheet (side panel), Drawer (mobile bottom sheet) |
| FR-122 | Popover, Hover Card |
| FR-123 | Context Menu, Menubar |

**Navigation & Layout**

| ID | Component |
|---|---|
| FR-130 | Breadcrumb, Pagination |
| FR-131 | Navigation Menu |
| FR-132 | Sidebar (collapsible, responsive) |
| FR-133 | Accordion, Collapsible |
| FR-134 | Command (⌘K palette) |
| FR-135 | Scroll Area, Aspect Ratio, Resizable |

### 11. Overlay Behavior

| ID | Requirement |
|---|---|
| FR-140 | Render overlays through a **Portal**. |
| FR-141 | Smart positioning with collision detection and auto-flip. |
| FR-142 | **Focus trap** inside modals; restore focus to trigger on close. |
| FR-143 | Lock page scroll while a modal is open. |
| FR-144 | Close on Esc and outside click (configurable). |
| FR-145 | Support nested overlays (dialog in dialog, submenus). |
| FR-146 | Enter/exit animations that don't break unmounting. |

### 12. Advanced Accessibility

| ID | Requirement |
|---|---|
| FR-150 | Roving tabindex and typeahead in menus and lists. |
| FR-151 | Label/description/error linked via `aria-describedby` and `aria-invalid`. |
| FR-152 | Live regions announce toasts and async status. |
| FR-153 | Minimum 44×44px touch targets on mobile. |

### 13. Forms Integration

| ID | Requirement |
|---|---|
| FR-160 | Unified `Field` wrapper: label, description, error message, required indicator. |
| FR-161 | Integration with React Hook Form (and/or TanStack Form) and schema validation (Zod). |
| FR-162 | Custom inputs (Select, Combobox, Switch) support native `name` + hidden inputs for plain `<form>` and Server Actions. |
| FR-163 | Support form reset and default values. |

### 14. i18n

| ID | Requirement |
|---|---|
| FR-170 | All built-in strings (Close, Next, No results…) are translatable. |
| FR-171 | Locale-aware date and number formatting (Calendar, Date Picker). |

### 15. Responsive Behavior

| ID | Requirement |
|---|---|
| FR-180 | All components work on mobile, tablet, desktop. |
| FR-181 | Adaptive patterns: Dialog → Drawer on mobile; Sidebar collapses. |
| FR-182 | Touch & swipe support (Drawer, Carousel). |

### 16. Distribution — CLI & Registry

| ID | Requirement |
|---|---|
| FR-190 | CLI `init`: sets up tokens, `cn` util, Tailwind config, and config file. |
| FR-191 | CLI `add <component>`: copies source into the project. |
| FR-192 | Registry (JSON) describing each component: files, dependencies, registry dependencies. |
| FR-193 | Automatic resolution of inter-component dependencies (e.g. Combobox → Popover + Command). |
| FR-194 | Config file (`components.json`): path aliases, style, base color, CSS variables on/off, RTL on/off. |
| FR-195 | Compatible with Next.js (App Router), Vite, Remix; Tailwind v4. |

### 17. Documentation Site

| ID | Requirement |
|---|---|
| FR-200 | Live examples for each component with copy-code button. |
| FR-201 | Props table, common recipes, keyboard shortcuts, a11y notes. |
| FR-202 | Tokens/colors reference page. |
| FR-203 | Docs site itself supports Light/Dark and LTR/RTL toggles. |

### 18. Quality & Testing

| ID | Requirement |
|---|---|
| FR-210 | Unit tests for component behavior. |
| FR-211 | Automated accessibility tests (axe). |
| FR-212 | Semantic versioning + changelog. |

---

## P2 — Advanced Features & AI Generation MVP (v1.x)

### 19. Advanced Components

| ID | Component |
|---|---|
| FR-300 | Data Table: sorting, filtering, pagination, row selection, column visibility. |
| FR-301 | Chart (built on a chart lib, themed via tokens). |
| FR-302 | Carousel. |
| FR-303 | Blocks: ready-made sections (login, dashboard, pricing, settings). |

### 20. Advanced Theming

| ID | Requirement |
|---|---|
| FR-310 | Multiple brand themes. |
| FR-311 | Scoped theme overrides on part of a page. |
| FR-312 | Visual **Theme Generator** with live preview on sample components. |
| FR-313 | Auto contrast check (WCAG AA) with auto-correction. |
| FR-314 | Export theme as CSS variables and JSON tokens. |

### 21. AI-Ready Kit (Grounding Layer)

| ID | Requirement |
|---|---|
| FR-320 | `llms.txt` + clean Markdown docs per component (name, purpose, props, variants, examples). |
| FR-321 | Machine-readable registry including props, variants, and usage examples. |
| FR-322 | AI rules file (`AGENTS.md` / `CLAUDE.md` / `.cursorrules`) enforcing: kit components only, tokens only, logical properties, a11y. |
| FR-323 | Project awareness: generator reads `components.json` and installed components. |

### 22. Prompt-to-UI Generation (MVP)

**Input**

| ID | Requirement |
|---|---|
| FR-330 | Free-text prompt in Arabic or English. |
| FR-331 | Scope selector: component, block, full page, or theme. |
| FR-332 | Starter prompt templates (auth, dashboard, pricing, settings). |

**Output**

| ID | Requirement |
|---|---|
| FR-340 | Generates React + TypeScript + Tailwind code using **only kit components and tokens**. |
| FR-341 | Lists required kit components and npm dependencies. |
| FR-342 | Includes realistic mock data. |
| FR-343 | Output is responsive and supports Dark mode and RTL by default. |

**Preview**

| ID | Requirement |
|---|---|
| FR-350 | Live preview in an isolated sandbox (iframe). |
| FR-351 | Toggles: Light/Dark, LTR/RTL, mobile/tablet/desktop. |
| FR-352 | Side-by-side code and preview. |
| FR-353 | Streaming output with a Stop button. |

**Validation**

| ID | Requirement |
|---|---|
| FR-360 | TypeScript and lint checks pass. |
| FR-361 | Every import resolves to an existing kit component. |
| FR-362 | No hardcoded colors/spacing outside tokens. |
| FR-363 | No physical direction classes (`ml-`, `left`…). |
| FR-364 | On failure, errors are fed back to the model for self-correction before display. |

**Integration**

| ID | Requirement |
|---|---|
| FR-370 | `npx <kit> add <generated-id>` installs generated code and dependencies. |
| FR-371 | Server-side API key management (keys never exposed to the browser). |

### 23. Theme from Prompt

| ID | Requirement |
|---|---|
| FR-380 | Generate full light + dark tokens from a description ("warm coffee theme"). |
| FR-381 | Extract palette from an uploaded logo or image. |

---

## P3 — Scale & Polish (v2.0+)

### 24. Generation — Advanced

| ID | Requirement |
|---|---|
| FR-400 | Multi-turn iteration: each prompt modifies the previous result. |
| FR-401 | Click-to-select an element in the preview and edit it by prompt. |
| FR-402 | Version history with restore and diff. |
| FR-403 | Manual code edits are respected in subsequent generations. |
| FR-404 | Generate multiple variants for one prompt and pick one. |
| FR-405 | Image/screenshot/wireframe → UI. |
| FR-406 | Figma frame → UI. |
| FR-407 | Model/provider selection (Claude, GPT, Gemini). |
| FR-408 | Usage limits per user/plan and usage/cost logs. |

### 25. Ecosystem & Integrations

| ID | Requirement |
|---|---|
| FR-410 | **MCP Server**: lets Claude Code / Cursor search, generate, and install from the registry. |
| FR-411 | Shareable links for generated results; save to a private team registry. |
| FR-412 | Open in StackBlitz / CodeSandbox. |
| FR-413 | Figma library and variables sync with tokens. |
| FR-414 | CLI `diff` / `update` to pull upstream component changes. |
| FR-415 | Hijri calendar support. |

### 26. Quality at Scale

| ID | Requirement |
|---|---|
| FR-420 | Visual regression testing. |
| FR-421 | Storybook / playground. |
| FR-422 | Migration guides between major versions. |

---

## Non-Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | SSR / React Server Components compatible; `"use client"` only where needed. | P0 |
| NFR-02 | Visual consistency: every component uses tokens, no hardcoded values. | P0 |
| NFR-03 | Tree-shakable, small bundle; avoid unnecessary re-renders. | P1 |
| NFR-04 | Supports the latest two versions of major browsers. | P1 |
| NFR-05 | Generated output begins streaming within a few seconds. | P2 |
| NFR-06 | Generation sandbox is isolated: no access to app cookies, storage, or network beyond allowlist. | P2 |
| NFR-07 | Protection against prompt injection from uploaded images/files. | P2 |
| NFR-08 | Consistency: same prompt + same kit yields stylistically similar results. | P3 |
| NFR-09 | Privacy: clear disclosure of what is sent to the model; project code sent only with consent. | P2 |

---

## Suggested Tech Stack

| Layer | Choice |
|---|---|
| Primitives | Radix UI (or React Aria) |
| Styling | Tailwind CSS v4 + CSS variables |
| Variants | `class-variance-authority` + `tailwind-merge` + `clsx` |
| Icons | Lucide |
| Forms | React Hook Form + Zod |
| Tables | TanStack Table |
| Docs | Next.js + MDX |
| Testing | Vitest + Testing Library + axe |
| AI generation | Vercel AI SDK (streaming), sandboxed iframe preview |
