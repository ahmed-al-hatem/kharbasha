# Kharbasha

A planned copy-in React UI kit with a hand-drawn paper aesthetic, Arabic and Latin type, logical layout and accessible interactions.

**Development snapshot. No installable release.

| Review order | Document |
| --- | --- |
| 1 | [Inventory and source roles](INVENTORY.md) |
| 2 | [Component gaps and owner choices](GAPS.md) |
| 3 | [Contrast audit](CONTRAST.md) |
| 4 | [Proposed decisions](DECISIONS.md) |
| 5 | [Delivery plan and requirement ledger](PROGRESS.md) |

Reference material includes the [design guide](DESIGN.md), [original requirements](ui-kit-requirements.md) and [measurement index](EVIDENCE.md).

## Local development

Use Node 24 and the pnpm version declared in package.json. Run `pnpm install --frozen-lockfile`, then `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build`. The [token audit](packages/tokens/README.md) documents both themes. See [root providers](packages/ui/src/providers/README.md) for first paint, persistence and direction. Import `@kharbasha/ui/fonts` once alongside the stylesheet. Override `--font-hand-ar` and `--font-text-ar` on the root to change the Arabic families.
