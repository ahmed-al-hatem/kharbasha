# Changelog

All notable changes to Kharbasha are recorded here. The project follows [Semantic Versioning](https://semver.org). Because components are copied into your project, a release changes what `kharbasha add` writes; it never changes code you have edited. Breaking changes list migration steps.

## 0.3.0 · 2026-12-24

Seventeen new components, so `kharbasha add` now offers 54. Components you already installed are unchanged.

### Components

- **Forms:** Field (label, description, error and an optional marker, wired to the control inside), Toggle, Slider (one value or a range, with marks) and File Upload (drag and drop or browse, type, size and count limits, progress for each file).
- **Overlays:** Popover, Hover Card, Alert Dialog, Sheet (from the start, end, top or bottom) and Context Menu.
- **Search:** Command (a command palette built on Dialog, no `cmdk`) and Combobox (single or multiple choice, with an option to create a value). Search ignores case, Latin accents, Arabic short vowels and Arabic letter variants.
- **Dates:** Calendar, Date Picker and Date Range Picker. They use `Intl` with no date library, values are ISO strings (`YYYY-MM-DD`) so they never shift with time zones, the Gregorian calendar is the default, the week starts from the locale, and Arabic shows Latin digits unless you pass `digits="arab"`.
- **Layout and feedback:** Resizable, Empty State and Pagination.
- Every new component supports RTL, uses theme tokens only, passes an axe check in its tests, and reads its labels from `LocaleProvider` in English and Arabic.

### Known limits

- Date Picker and Date Range Picker open the calendar to pick a date. Typing a date into the field is not supported yet.
- Resizable always lays out side by side panels from left to right, because `react-resizable-panels` has no RTL mode. Each panel's content keeps the page direction. In Arabic, put the panel meant for the right last in your markup.

### CLI

- `kharbasha add resizable` installs `react-resizable-panels` 4.28.1. The other new components need no new libraries.
- The shared files gain `lib/date.ts` and `lib/match.ts`, and `lib/locale.tsx` gains the labels the new components use.
- `kharbasha add` now updates a shared file from `init` (under `lib`, `providers` and `fonts.ts`) when your copy is exactly one that an earlier release wrote, and lists it as updated. A project made with 0.2.2 or earlier gets the new `lib/locale.tsx` this way the first time you add one of the new components. Copies you edited are kept as before; if you changed `lib/locale.tsx`, move your strings to the `messages` prop of `LocaleProvider`, delete the file and run `kharbasha add` again. Stylesheets are never replaced.

## 0.2.2 · 2026-12-24

No changes for users. Component source, the CLI and the libraries that new installs get are the same as in 0.2.1.

- This is the first version published by the release workflow when the release pull request is merged into `main`, through npm trusted publishing with provenance. No npm token is stored anywhere.

## 0.2.1 · 2026-12-22

Updated libraries. Component source is unchanged since 0.2.0.

- `kharbasha add` in a `--no-css-variables` project reads a malformed `tokens.css` in linear time.
- New installs use `radix-ui` 1.9.1, `lucide-react` 1.94.0, `tailwindcss` 4.3.5, `react-hook-form` 7.94.0 and `tailwind-merge` 3.7.3. Packages your project already has stay as they are.
- With the new `radix-ui`, a Toggle Group has `role="toolbar"` instead of `role="group"`. With the new `lucide-react`, a few icons are redrawn and some of their class names changed, such as `lucide-trash2` to `lucide-trash`.

## 0.2.0 · 2026-12-22

Dark themes. Existing projects keep their colors until you run `kharbasha theme`.

### Themes

- New default dark mode, **Midnight ink**: the marker, tape and sticky notes stay yellow with dark ink on them, outlines are softer, and the offset shadow takes the canvas hue. The light mode is unchanged.
- Three more dark themes: **Chalkboard**, **Charcoal and stickies** and **Mulberry ink**. All four pass WCAG AA and keep the shadow at 3:1.
- `createDark` builds a full theme from as few as two colors and lifts text, outlines and shadows that would be hard to read.
- Links, secondary text and focus rings on bright surfaces take that surface's own text color in dark mode (`styles/surface.css`).
- New token `--note-ink` for text on `--note-*` fills. Inline code, flat keys and table headers now use `--note-yellow`.

### CLI

- `kharbasha theme <name>` switches the dark theme and `kharbasha theme ./file.json` applies your own seed colors. `kharbasha theme` lists the choices. The command writes a separate `theme.css`, never edits `tokens.css`, and refuses to replace a `theme.css` you changed unless you pass `--force`.
- `kharbasha init --theme <name|file.json>` picks the theme during setup. It also works with `--no-css-variables`.
- Projects created with 0.1.0 can use `kharbasha theme`. It adds the colors and styles that the older files lack.

### Security

- `kharbasha init` installs `zod@4.6.7`. The version that 0.1.0 installs (4.3.5) can exhaust memory while validating oversized collections. Existing projects: update `zod` to 4.6.6 or newer.

### Documentation

- New Themes page: switch the whole site between themes, edit any color with a live preview and contrast ratios, then copy the CLI command, CSS, JSON or a link.

## 0.1.0 · 2026-12-21

First public version of the [`kharbasha`](https://www.npmjs.com/package/kharbasha) CLI on npm, published from GitHub Actions with provenance.

### Components

- **P0, complete (19):** Button (FR-060), Input, Textarea and Label (FR-061), Checkbox, Radio Group and Switch (FR-062), Select (FR-063), Card (FR-064), Badge and Avatar (FR-065), Separator (FR-066), Dialog (FR-067), Dropdown Menu (FR-068), Tooltip (FR-069), Tabs (FR-070), Toast (FR-071), Skeleton and Spinner (FR-072).
- **P1 (18):** Accordion, Alert, Aspect Ratio, Breadcrumb, Button Group, Collapsible, Drawer, Icon Button, Input OTP, Kbd, Menubar, Navigation Menu, Progress, Scroll Area, Sidebar, Table, Toggle Group and Typography.
- An `Icon` helper for Lucide icons that mirrors directional glyphs in RTL.
- Every interactive component supports controlled and uncontrolled use, native forms (submit and reset), `ref` forwarding, and the default, hover, focus-visible, active, disabled, loading, invalid and read-only states where they apply.

### Foundations

- Design tokens generated to CSS variables and JSON: semantic color pairs that pass WCAG AA, status colors, spacing, paper radii, strokes, z-index layers and motion.
- Dark theme derived from the paper and ink palette, including an offset shadow kept at 3:1 against the canvas and cards.
- `ThemeProvider` and a pre-paint `ThemeScript` (light, dark and system, persisted across tabs), and `DirectionProvider` for LTR and RTL.
- Arabic typography with Marhey and Noto Sans Arabic, replaceable through two CSS variables. A `LocaleProvider` translates built-in strings and formats dates and numbers.
- Reduced motion is respected everywhere. Touch targets grow to 44 × 44 on coarse pointers.
- Form helpers for React Hook Form with Zod.

### CLI and registry

- `kharbasha init` writes `components.json`, tokens, base styles, providers and helpers. Options: `--rtl`, `--no-css-variables` and `--no-install`.
- `kharbasha add <component…>` copies sources, resolves components they depend on, and installs npm dependencies with the project's package manager. It keeps files you have edited.
- The registry ships inside the package, so no hosted registry is needed.

### Documentation

- Next.js and MDX site with a page per component (live preview, code, installation, API table and accessibility notes), Getting started, Foundations, ⌘K search, theme and direction switches, sitemap, Open Graph image and `llms.txt`.

### Quality

- 96 component and helper tests, 7 token tests, 7 CLI tests and 1 docs test.
- axe: 0 WCAG A/AA violations on all 41 docs pages in light and dark, LTR and RTL, in Chromium, Firefox and WebKit.
- Lighthouse: 100 in every category on desktop; mobile performance 96 (home) and 91 (component page); cumulative layout shift 0.
- Clean installs verified in new Next.js 16 and Vite 8 projects.

### License

- Released under the MIT License.

### Known limits

- Not yet tested on real Safari devices, prior browser versions, screen readers or touch hardware.
- 17 P1 components are deferred until they have designs, including Combobox, Popover, Command, Calendar and Date Picker.
