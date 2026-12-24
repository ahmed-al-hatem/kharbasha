# Kharbasha · خربشة

Hand-drawn React components for the web: squared-notebook paper, ink outlines, hard offset shadows and marker highlights, with Arabic and Latin typography, right-to-left layouts and accessible interactions built in.

Like [shadcn/ui](https://ui.shadcn.com), Kharbasha is **not a dependency**. A small CLI copies each component's source into your project, and from then on the code is yours.

![Kharbasha landing page in light mode](.github/readme/home-light.png)

> **Version 0.2.2.** [![npm](https://img.shields.io/npm/v/kharbasha)](https://www.npmjs.com/package/kharbasha) Docs: **[kharbasha.ahmadhatem.dev](https://kharbasha.ahmadhatem.dev)**.

## The name

**خربشة (kharbasha)** is a Levantine word for a quick, spontaneous scribble: the kind of drawing you make in the margin of a school notebook. That is the whole identity of the kit: lines that are not perfectly straight, corners that wobble, a yellow marker behind the important word and a pencil shadow under every card.

## What you get

- **54 components**: all 19 P0 essentials (Button, Input, Textarea, Label, Checkbox, Radio Group, Switch, Select, Card, Badge, Avatar, Separator, Dialog, Dropdown Menu, Tooltip, Tabs, Toast, Skeleton, Spinner) and 35 more (Accordion, Alert, Alert Dialog, Aspect Ratio, Breadcrumb, Button Group, Calendar, Collapsible, Combobox, Command, Context Menu, Date Picker, Date Range Picker, Drawer, Empty State, Field, File Upload, Hover Card, Icon Button, Input OTP, Kbd, Menubar, Navigation Menu, Pagination, Popover, Progress, Resizable, Scroll Area, Sheet, Sidebar, Slider, Table, Toggle, Toggle Group, Typography).
- **Design tokens** as CSS variables and JSON: semantic colors that meet WCAG AA in light and dark themes, a spacing scale, paper radii and offset shadows.
- **Four dark themes**: Midnight ink (the default), Chalkboard, Charcoal and stickies, and Mulberry ink. Or build your own from a few colors, with contrast corrected for you, on the docs site's Themes page. A theme script applies the light or dark choice before first paint.
- **RTL from day one**: logical properties only, mirrored directional icons, a `DirectionProvider`, and Arabic fonts (Marhey and Noto Sans Arabic) that you can swap.
- **Accessibility**: Radix primitives for interactive behavior, full keyboard support, visible focus, and axe checks in Chromium, Firefox and WebKit.
- **A docs site** with live previews, API tables, ⌘K search and an [`llms.txt`](https://kharbasha.ahmadhatem.dev/llms.txt) index.

| Dark and right-to-left | Mobile | Components |
| --- | --- | --- |
| ![Landing page in dark mode, right-to-left](.github/readme/home-dark-rtl.png) | ![Mobile landing page in dark mode, right-to-left](.github/readme/mobile-dark-rtl.png) | ![Select component page with its list open](.github/readme/component-select.png) |

## Install

Requirements: React 19, TypeScript, Tailwind CSS v4 and Node 22.12 or newer. Tested with Next.js 16 (App Router) and Vite 8.

In your project:

```sh
npx kharbasha@latest init            # add --rtl for a right-to-left app
npx kharbasha@latest add button dialog select
```

To pin the CLI version, install it with `npm install -D kharbasha` and run `npx kharbasha`.

`init` writes `components.json`, the tokens, the base stylesheet, the providers and the `cn` helper. `add` copies components and the components they depend on (for example, Button brings Spinner), and installs their npm dependencies. Then:

1. Import `styles/kharbasha/index.css` and `styles/kharbasha/fonts` once at the app root. Keep a single Tailwind entry. In Vite, add `@tailwindcss/vite`; Next.js uses its Tailwind plugin.
2. Put `ThemeScript` in the document head and wrap the app in the generated `KharbashaProvider`.
3. Import components from `components/ui`. They are yours to edit.

The [Getting started guide](apps/docs/app/guide/content.mdx) covers Next.js and Vite step by step, and the [CLI README](packages/cli/README.md) documents the options.

## Repository

| Path | Contents |
| --- | --- |
| `packages/ui` | Component sources, styles, providers and tests (Vitest, Testing Library, vitest-axe) |
| `packages/tokens` | Token generator, `tokens.css`, `tokens.json` and contrast tests |
| `packages/cli` | The `kharbasha` CLI and the registry it ships |
| `apps/docs` | Next.js and MDX documentation site |
| `registry/`, `docs/`, `examples/` | Generated registry JSON, component API pages, live examples |

```sh
pnpm install --frozen-lockfile
pnpm --filter @kharbasha/docs dev   # http://localhost:3000
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

Project records: [ui-kit-requirements.md](ui-kit-requirements.md) (FR list), [DECISIONS.md](DECISIONS.md), [PROGRESS.md](PROGRESS.md), [QA.md](QA.md) (browser, size, Lighthouse and install results) and [CHANGELOG.md](CHANGELOG.md).

## Credits

Kharbasha's visual language (the squared-paper palette, ink and pencil colors, marker highlights, hand-drawn radii and offset shadows, and the Caveat and Shantell Sans pairing) is based on the landing page of [TwinDesk](https://github.com/InukaAsith/TwinDesk) by [InukaAsith](https://github.com/InukaAsith). Thank you for the inspiration. Kharbasha's components, tokens pipeline, dark theme, RTL support and CLI are its own work.

Built on [Radix UI](https://www.radix-ui.com), [Tailwind CSS](https://tailwindcss.com), [class-variance-authority](https://cva.style) and [Lucide](https://lucide.dev); the copy-in model follows [shadcn/ui](https://ui.shadcn.com). Fonts: Caveat, Shantell Sans, JetBrains Mono, Marhey and Noto Sans Arabic.

## License

[MIT](LICENSE) © 2026 Ahmed Al-Hatem. Components you copy into your project with the CLI are yours to use, change and ship. Bundled fonts are under the SIL Open Font License 1.1.
