# Contributing to Kharbasha

Thanks for helping. Kharbasha is a copy-in UI kit: the CLI copies component source into people's projects, so every component has to stand on its own, stay readable and keep its accessibility guarantees.

## Before you start

- Open an issue first for new components or behavior changes, so we can agree on the design and API.
- Small fixes (typos, docs, clear bugs) can go straight to a pull request.
- Work from the `dev` branch and target `dev` in your pull request. `main` is the released docs site.

## Setup

Node 22.12 or newer and pnpm (the version in `package.json` → `packageManager`).

```sh
pnpm install --frozen-lockfile
pnpm --filter @kharbasha/docs dev   # docs site on http://localhost:3000
```

Before opening a pull request, run the same checks as CI:

```sh
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

## Rules every component follows

1. **Tokens only.** No hex colors, `px` values or arbitrary Tailwind values (`w-[…]`) in `packages/ui/src`. `pnpm lint` enforces it.
2. **RTL from the start.** Logical properties only (`ms-`, `pe-`, `start-`, `inline-size`…). Never `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left` or `text-right`.
3. **Accessibility.** Use Radix primitives for interactive behavior, full keyboard support and a visible focus ring. Text pairs meet WCAG AA in light and dark themes.
4. **Tests.** Each component has tests for keyboard use, focus, controlled and uncontrolled state and an axe check (`packages/ui/src/components/*.test.tsx`).

## Adding a component

A component touches these files. The registry is generated from them.

| File | Purpose |
| --- | --- |
| `packages/ui/src/components/x.tsx` | Source |
| `packages/ui/src/styles/x.css` | Styles, imported by `packages/ui/src/styles/tokens.css` (lint checks this) |
| `packages/ui/src/components/x.test.tsx` | Tests |
| `examples/x.tsx` and `docs/x.md` | Live example and API page |
| `apps/docs/app/catalog.ts` and `apps/docs/app/demos.tsx` | Docs navigation and preview |

Then run `pnpm --filter kharbasha registry` and commit the updated `registry/` files.

## Releases

Only the `kharbasha` CLI (`packages/cli`) is published. Maintainers run `/release patch|minor|major` in Claude Code (`.claude/skills/release`): it bumps the version with `scripts/release.mjs`, writes the CHANGELOG section, runs the checks and opens a pull request into `dev`. Once that is merged, `/release` opens a `Release x.y.z` pull request from `dev` into `main`. Merging it with a merge commit is the release: `.github/workflows/release.yml` then publishes to npm through trusted publishing and creates the `vX.Y.Z` tag and the GitHub Release. Contributors don't change versions or the CHANGELOG release headings.

## Commits and pull requests

- Branch and commit prefixes: `feat/`, `fix/`, `refactor/`, `chore/`.
- Describe what changed and how you checked it. Screenshots in light, dark and RTL help for visual changes.
- By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
