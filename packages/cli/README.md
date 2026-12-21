# Kharbasha CLI

Use a React 19 TypeScript project with a Tailwind v4 build pipeline and Node 22.12 or newer. The package is private. From the repository root run `pnpm --filter kharbasha build`. Then switch to the consumer project and use the path to that checkout.

```sh
node /path/to/kharbasha/packages/cli/bin.mjs init --rtl
node /path/to/kharbasha/packages/cli/bin.mjs add button dialog
```

Alternatively, pack the built CLI locally, install the tarball in the consumer and run `npx kharbasha init` and `npx kharbasha add button`. No hosted registry is needed.

The installer selects pnpm or Yarn by lockfile and otherwise uses npm. Add `--no-install` to print missing packages instead. It preserves existing project dependencies and component edits. Review conflicting local files when the installer reports them.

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

## Connect to the host

1. Import the generated styles/kharbasha/index.css and styles/kharbasha/fonts from the app entry. The stylesheet already imports Tailwind. Keep a single Tailwind entry in the host and preserve the managed component import marker. Next.js can use its existing Tailwind 4 PostCSS plugin. Vite and Remix can use their existing Tailwind 4 Vite plugin.
2. Use providers/kharbasha.tsx to wrap the app. Its initial direction follows the rtl flag. Set the same dir on the server-rendered HTML element. A runtime dir prop overrides that default. Put ThemeScript from providers in the document head before visible content.
3. Import installed components from the directory selected by aliases.components. Each file is owned by the project.

## Registry maintenance

Run `node packages/cli/generate.mjs` after integrating source changes to refresh registry/*.json in Git. The package build creates a separate dist/registry for offline installs. A base entry provides tokens, fonts, utilities and providers. UI entries include TypeScript and matching CSS, versioned third-party dependencies and registryDependencies. The CLI resolves nested dependencies before writing, rejects circular graphs and refuses paths outside the project.

Tests use fixture manifests and directory layouts for Next.js, Vite and Remix. They verify source generation without booting framework servers.
