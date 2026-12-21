# Kharbasha

A copy-in React UI kit with a hand-drawn paper aesthetic, Arabic and Latin type, logical layout and accessible interactions.

**Private preview** with 28 components. The CLI is available from a local tarball. It is unpublished on npm.

| Review order | Document |
| --- | --- |
| 1 | [Inventory and source roles](INVENTORY.md) |
| 2 | [Component gaps and owner choices](GAPS.md) |
| 3 | [Contrast audit](CONTRAST.md) |
| 4 | [Decisions](DECISIONS.md) |
| 5 | [Delivery plan and requirement ledger](PROGRESS.md) |

Reference material includes the [design guide](DESIGN.md), [original requirements](ui-kit-requirements.md) and [measurement index](EVIDENCE.md).

## Local development

Use Node 24 and the pnpm version declared in package.json. Run `pnpm install --frozen-lockfile`, then `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build`. The [token audit](packages/tokens/README.md) documents both themes. See [root providers](packages/ui/src/providers/README.md) for first paint, persistence and direction. Import `@kharbasha/ui/fonts` once alongside the stylesheet. Override `--font-hand-ar` and `--font-text-ar` on the root to change the Arabic families.

## Documentation

Run `pnpm --filter @kharbasha/docs dev` and open [the local site](http://localhost:3000). Use Ctrl or ⌘ with K to search titles, API text and guides. Inspect [Button](http://localhost:3000/components/button), [tokens](http://localhost:3000/foundations) or [the Markdown index](http://localhost:3000/llms.txt). Set DOCS_ORIGIN to the canonical URL before a production build. The default is http://localhost:3000.

## Local distribution

Run `pnpm --filter kharbasha build` and then `pnpm pack` from packages/cli. In a React 19 project with Tailwind v4, install the resulting tarball as a dev dependency. Run `npx kharbasha init` and `npx kharbasha add button` after installation. The [guide](apps/docs/app/guide/content.mdx) covers aliases, providers and style imports. Run `node packages/cli/generate.mjs` after edits to UI sources to update the committed registry.

Review [QA.md](QA.md) before promoting dev. The deferred components are listed in [GAPS.md](GAPS.md).
