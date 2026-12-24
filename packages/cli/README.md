# Kharbasha CLI

Copy hand-drawn, accessible React components into your project as source you own. Docs: [kharbasha.ahmadhatem.dev](https://kharbasha.ahmadhatem.dev).

Use a React 19 TypeScript project with a Tailwind v4 build pipeline and Node 22.12 or newer.

```sh
npx kharbasha@latest init --rtl
npx kharbasha@latest add button dialog
```

The component registry ships inside this package, so no hosted registry or network call is needed beyond installing npm dependencies.

The installer selects pnpm or Yarn by lockfile and otherwise uses npm. Add `--no-install` to print missing packages instead. It preserves existing project dependencies and component edits. Shared TypeScript files from `init` (`lib`, `providers` and `fonts.ts`) that you never changed are updated when a newer release needs them, and the installer lists them. Review conflicting local files when the installer reports them.

## Configure

Create components.json before init to choose alternative paths. Aliases are project-relative directories. Generated imports use relative paths so no bundler aliases are required.

```json
{
  "style": "paper",
  "baseColor": "ink",
  "rtl": true,
  "cssVariables": true,
  "aliases": {
    "components": "src/components/ui",
    "providers": "src/providers",
    "styles": "src/styles/kharbasha",
    "lib": "src/lib"
  }
}
```

The installer recognizes Remix's app directory, a src directory or root files. Paper and ink are the only supported style and palette. Choose aliases and theme mode before copying. Use a clean destination when switching modes. The optional `--no-css-variables` init flag resolves semantic paints to CSS `light-dark()` at copy time. Tailwind keeps its compiler vocabulary and the shared layout and typography variables required by the source.

## Choose a dark theme

Light mode is shared. The dark presets are `midnight` (the default), `chalkboard`, `charcoal` and `mulberry`.

```sh
npx kharbasha@latest init --theme chalkboard   # during setup
npx kharbasha@latest theme                     # list presets and the current theme
npx kharbasha@latest theme mulberry            # switch
npx kharbasha@latest theme ./my-theme.json     # use your own colors
```

A custom theme is a JSON file. `paper` and `marker` are required and every color is `#rrggbb`. Other seeds are `card`, `ink`, `pencil`, `border`, `faint`, `shadow`, `note`, `blue`, `red` and `note-yellow`, `note-pink`, `note-blue`, `note-green`, `note-orange`, `note-purple`. Missing colors are derived, and text, outlines and shadows are adjusted when their contrast is too low.

```json
{ "name": "my-theme", "seeds": { "paper": "#102030", "marker": "#ffcc00" } }
```

The command writes `theme.css` in your styles directory, imports it after `tokens.css` and records the theme in components.json, with the seeds of a custom theme. It never edits `tokens.css` or your components. Put overrides in another stylesheet imported after `theme.css`: if `theme.css` itself was edited, the command stops unless you pass `--force`.

Projects created with 0.1.0 can use the same command. It adds the missing `surface.css`, and `theme.css` also carries colors and one input-otp rule that the older files lack.

With `--no-css-variables`, colors are written into each copied file. Pick the theme with `init --theme <name> --no-css-variables`. Later `add` calls reuse it, and `kharbasha theme <name>` reports an error because the copied files belong to you.

## Connect to the host

1. Import the generated styles/kharbasha/index.css and styles/kharbasha/fonts from the app entry. The stylesheet already imports Tailwind. Keep a single Tailwind entry in the host and preserve the managed component import marker. Next.js can use its existing Tailwind 4 PostCSS plugin. Vite and Remix can use their existing Tailwind 4 Vite plugin.
2. Use providers/kharbasha.tsx to wrap the app. Its initial direction follows the rtl flag. Set the same dir on the server-rendered HTML element. A runtime dir prop overrides that default. Put ThemeScript from providers in the document head before visible content.
3. Import installed components from the directory selected by aliases.components. Each file is owned by the project.

## Registry maintenance

Run `node packages/cli/generate.mjs` after integrating source changes to refresh registry/*.json in Git. The package build creates a separate dist/registry for offline installs and copies the theme modules from packages/tokens to dist/themes. A base entry provides tokens, fonts, utilities and providers. UI entries include TypeScript and matching CSS, versioned third-party dependencies and registryDependencies. The CLI resolves nested dependencies before writing, rejects circular graphs and refuses paths outside the project.

Tests use fixture manifests and directory layouts for Next.js, Vite and Remix. They verify source generation without booting framework servers.
