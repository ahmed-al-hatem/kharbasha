# Kharbasha · handoff

Start with [HANDOFF.md](HANDOFF.md). Run commands from the repository root using Node 24 and pnpm 11.25.0.

## Rebuild the private CLI

```sh
pnpm install --frozen-lockfile
pnpm --filter kharbasha build
(cd packages/cli && pnpm pack)
```

The pack hook rebuilds the distribution registry. Expect `packages/cli/kharbasha-0.1.0.tgz` at the current version. No tarball is tracked. The CLI reads `packages/cli/dist/registry/` when bundled and falls back to the repository's `registry/` folder. Both paths are relative to the executable module. No registry website is required. Installing third-party dependencies can still require network access.

## Evidence

- [Scope and counts](evidence/scope.md) and [executed tests](evidence/tests.md)
- [Phase zero](phase-0/README.md) contains all nine original files, extracted without editing. The source ZIP SHA-256 is `2cb4d3bf2027084f59330e3f6b84592d035b51fb0da2a3dfcd9afd360e864ddf`. Root documents supersede archived proposals.
- [Inventory](reports/Inventory.md), [Gaps](reports/Gaps.md), [Tokens](reports/Tokens.md), [Providers](reports/Providers.md), [Displaykit](reports/Displaykit.md), [Navkit](reports/Navkit.md), [Interactionkit](reports/Interactionkit.md), [Layoutkit](reports/Layoutkit.md), [Clikit](reports/Clikit.md), [Extras](reports/Extras.md)
- [Home](screenshots/Kharbasha.png) and [Button](screenshots/Kharbasha-Button.png) at 1440 × 900, [RTL dark](screenshots/Kharbasha-RTL.png) at 375 × 820, [full dark mobile](screenshots/Kharbasha-Dark-Mobile.png) at 390 × 2177 from a 390 × 844 viewport. The first three are preserved originals. The fourth was captured during handoff from the production build.

## Recover the original worktrees

The [Git bundle](archive/worktrees.bundle) preserves the complete local branch history before the handoff commit, including two draft snapshots. It is independent of GitHub's commit IDs. The live source on dev is authoritative. Restore the snapshots only for investigation in a separate empty directory.

```sh
git bundle verify handoff/archive/worktrees.bundle
git clone --branch dev handoff/archive/worktrees.bundle ../kharbasha-history
git -C ../kharbasha-history branch -a
git -C ../kharbasha-history fsck --full
```

Compare `git bundle list-heads handoff/archive/worktrees.bundle` with [branches.txt](evidence/branches.txt). All 21 branch tips were restored into an empty bare repository and compared exactly. The two preliminary documentation snapshots are in feat/display and feat/docs-site. Do not merge those drafts over the integrated site.
