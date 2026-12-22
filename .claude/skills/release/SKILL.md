---
name: release
description: Prepare a kharbasha release. Bumps the CLI version, writes the CHANGELOG section from the commits since the last tag, runs every check and opens a "Release x.y.z" pull request into main. Never merges, tags or publishes; merging the pull request is the owner's approval, and GitHub Actions publishes after it.
argument-hint: "[patch|minor|major]"
disable-model-invocation: true
---

# /release

You prepare a release of the `kharbasha` CLI and stop at a pull request into `main`.
Merging that pull request is the owner's approval. After the merge,
`.github/workflows/release.yml` publishes to npm with trusted publishing, creates the
`vX.Y.Z` tag and the GitHub Release, and brings `dev` up to date with `main`.

## Never

- Never merge a pull request, push to `dev` or `main`, create or push a tag, run
  `npm publish`, or create a GitHub Release. Each of those belongs to the owner's merge
  and the workflow. Say so in your final message.
- Never edit `.github/workflows/release.yml`, repository settings or npm settings as
  part of a release.
- Never add a version suffix (`-rc`, `-beta`). The workflow and the helper accept plain
  `x.y.z` only.

## Steps

Talk to the owner in Syrian Arabic, as in the rest of the project.

1. **Bump type.** `$ARGUMENTS` should be `patch`, `minor` or `major`. If it is empty or
   anything else, read the commits since the last tag (step 3) and suggest one:
   `major` for a breaking change to what `kharbasha add` writes or to CLI flags, `minor`
   for a new component, command, option or theme, `patch` otherwise. Ask once and wait.

2. **Start clean and current.**
   ```sh
   git status --porcelain            # must print nothing; otherwise stop and say what is uncommitted
   git fetch origin --tags --prune
   ```
   Other Claude Code sessions work on this repository at the same time, so always build
   from `origin/dev`, never from a local branch.
   Stop if an open pull request into `main` already has a title starting with `Release`:
   ```sh
   gh api "repos/ahmed-al-hatem/kharbasha/pulls?state=open&base=main" --jq '.[] | "#\(.number) \(.title)"'
   ```
   Stop if `origin/dev` has nothing new for users since the last tag
   (`git log --oneline "$(git describe --tags --abbrev=0 origin/dev)..origin/dev"` shows only
   docs or release records). Say there is nothing to release.

3. **Branch and bump.**
   ```sh
   git switch --detach origin/dev
   prev=$(node scripts/release.mjs version)
   new=$(node scripts/release.mjs next <bump>)
   git switch -c "chore/release-$new"
   node scripts/release.mjs bump <bump>   # CLI package.json, README, docs home page, issue template, CLAUDE.md
   ```
   Check that the new tag does not exist yet: `git ls-remote --tags origin "refs/tags/v<new>"`
   must print nothing. If it exists, stop and tell the owner.

4. **Write the CHANGELOG section.** Read what changed for users:
   ```sh
   git log --no-merges --format='%h %s' "v$prev..origin/dev"
   git log --merges --format='%h %s%n%b' "v$prev..origin/dev"   # pull request titles
   git diff --stat "v$prev..origin/dev" -- packages registry
   ```
   Open the commits and diffs that matter; a commit subject alone is not enough.
   Add `## <new> · <today, YYYY-MM-DD>` right above the previous version's heading in
   `CHANGELOG.md`. If an `## Unreleased` section exists, move its entries into the new
   section and remove that heading. Match the existing entries:
   - Plain English, written for people who run `kharbasha`, about what `kharbasha add`,
     `init` or `theme` now writes or does. Not internal refactors, CI, docs-site-only
     changes or release records.
   - Group under `###` headings (Components, Themes, CLI, Security, Documentation) only
     when there are several entries; a short release is one sentence plus bullets, like 0.2.1.
   - Name versions of libraries that new installs get. Say when component source is
     unchanged. Breaking changes get migration steps.
   - No em dashes. No links to anything outside this repository and npm.

5. **Record the release in `CLAUDE.md`.** In the "الحالة" list, after the last line about a
   published `kharbasha@…` version, add one line in the same style: the new version, today's
   date, and that it publishes automatically when the owner merges the release pull request
   into `main` (details in CHANGELOG).

6. **Run every check.** All must pass; fix what you can, otherwise stop and report.
   ```sh
   pnpm install --frozen-lockfile
   pnpm --filter kharbasha registry && git status --porcelain -- registry   # must print nothing
   pnpm typecheck
   pnpm lint
   pnpm test
   pnpm build
   node scripts/release.mjs check <new>
   (cd packages/cli && npm pack --dry-run)
   ```
   Note the tarball size and file count from `npm pack --dry-run`.

7. **Commit, push the branch and open the pull request into `main`.**
   ```sh
   git add -A
   git commit -m "chore: release <new>"
   git push -u origin "chore/release-<new>"
   ```
   Open the pull request with the API (works with any `gh` setup):
   ```sh
   gh api repos/ahmed-al-hatem/kharbasha/pulls \
     -f base=main -f head="chore/release-<new>" -f title="Release <new>" \
     -F body=@/tmp/kharbasha-release-body.md --jq .html_url
   ```
   Write `/tmp/kharbasha-release-body.md` first with:
   - The CHANGELOG section for `<new>`.
   - The checks you ran and their results, and the `npm pack --dry-run` size and file count.
   - This line: "Merge with **Create a merge commit**. Merging publishes `kharbasha@<new>`
     to npm, creates `v<new>` and the GitHub Release, deploys the docs site and brings
     `dev` up to date. Nothing is published before the merge."

8. **Stop and report** to the owner, in Arabic, in a few lines: the pull request link,
   the version and bump type, the CHANGELOG entries in one or two lines, and that the
   checks passed. End by saying that nothing is merged, tagged or published, and that
   merging the pull request (merge commit) is what releases it.

## After the merge (only if the owner asks you to check)

Read the run with `gh run list --workflow release.yml --limit 3` and
`gh run view <id>`. Confirm `npm view kharbasha version` shows the new version and
`gh release view v<new>` exists. If the run failed, re-running it is safe: every step
skips what already exists. Do not publish by hand.
