---
name: release
description: Prepare a kharbasha release in two pull requests. `/release patch|minor|major` bumps the CLI version and writes the CHANGELOG in a pull request into dev. After the owner merges it, `/release` opens the "Release x.y.z" pull request from dev into main. Never merges, tags or publishes; merging into main is the owner's approval, and GitHub Actions publishes after it.
argument-hint: "[patch|minor|major]"
disable-model-invocation: true
---

# /release

A release takes two pull requests, and the owner merges both:

1. **Prepare** (`/release patch|minor|major`): version bump, CHANGELOG and checks on
   `chore/release-X.Y.Z`, in a pull request into `dev`. The docs preview on Vercel shows it.
2. **Release** (`/release` with no argument, once step 1 is merged): a pull request from
   `dev` into `main` titled `Release X.Y.Z`, merged with a merge commit.

After the merge into `main`, `.github/workflows/release.yml` publishes to npm with trusted
publishing and creates the `vX.Y.Z` tag and the GitHub Release. Nothing is published before
that merge.

## Never

- Never merge a pull request, push to `dev` or `main`, create or push a tag, run
  `npm publish`, or create a GitHub Release. Those belong to the owner's merges and the
  workflow. Say so in your final message.
- Never edit `.github/workflows/release.yml`, repository settings or npm settings as part
  of a release.
- Never add a version suffix (`-rc`, `-beta`). The workflow and the helper accept plain
  `x.y.z` only.

Talk to the owner in Syrian Arabic, as in the rest of the project.

## Which step

Start clean and current. Other Claude Code sessions work on this repository at the same
time, so always build from `origin/dev`, never from a local branch.
```sh
git status --porcelain            # must print nothing; otherwise stop and say what is uncommitted
git fetch origin --tags --prune
devVersion=$(git show origin/dev:packages/cli/package.json | node -p 'JSON.parse(require("fs").readFileSync(0, "utf8")).version')
git ls-remote --tags origin "refs/tags/v$devVersion"   # empty = dev holds an unreleased version
gh api "repos/ahmed-al-hatem/kharbasha/pulls?state=open" --jq '.[] | "#\(.number) \(.head.ref) -> \(.base.ref) \(.title)"'
```

- `$ARGUMENTS` is `patch`, `minor` or `major`: do **Prepare**. If `dev` already holds an
  unreleased version (no tag for `$devVersion`), stop and suggest `/release` instead.
- `$ARGUMENTS` is empty and `dev` holds an unreleased version: do **Release**.
- `$ARGUMENTS` is empty and `$devVersion` is already tagged: read the commits since that tag
  and suggest a bump: `major` for a breaking change to what `kharbasha add` writes or to CLI
  flags, `minor` for a new component, command, option or theme, `patch` otherwise. Ask once
  and wait.
- Stop if an open pull request already prepares or releases a version
  (head `chore/release-…`, or `dev -> main`). Link it instead.

## Prepare (`/release patch|minor|major`)

1. **Anything to release?** `git log --oneline "v$devVersion..origin/dev"` must show changes
   for users, not only docs or release records. Otherwise say there is nothing to release.

2. **Branch and bump.**
   ```sh
   git switch --detach origin/dev
   prev=$(node scripts/release.mjs version)
   new=$(node scripts/release.mjs next <bump>)
   git ls-remote --tags origin "refs/tags/v$new"   # must print nothing; otherwise stop and tell the owner
   git switch -c "chore/release-$new"
   node scripts/release.mjs bump <bump>   # CLI package.json, README, docs home page, issue template, CLAUDE.md
   ```

3. **Write the CHANGELOG section.** Read what changed for users:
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

4. **Record it in `CLAUDE.md`.** In the "الحالة" list, after the last line about a published
   `kharbasha@…` version, add one line in the same style: the new version, today's date,
   and that it publishes when the owner merges the `Release <new>` pull request into `main`
   (details in CHANGELOG).

5. **Run every check.** All must pass; fix what you can, otherwise stop and report.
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

6. **Commit, push the branch and open the pull request into `dev`.**
   ```sh
   git add -A
   git commit -m "chore: prepare release <new>"
   git push -u origin "chore/release-<new>"
   gh api repos/ahmed-al-hatem/kharbasha/pulls \
     -f base=dev -f head="chore/release-<new>" -f title="chore: prepare release <new>" \
     -F body=@/tmp/kharbasha-release-body.md --jq .html_url
   ```
   Write `/tmp/kharbasha-release-body.md` first with the CHANGELOG section for `<new>`, the
   checks you ran and their results, the `npm pack --dry-run` size and file count, and:
   "Merging this publishes nothing. After it is merged, run `/release` to open the
   `Release <new>` pull request into `main`."

7. **Stop and report** to the owner, in Arabic, in a few lines: the pull request link, the
   version and bump type, the CHANGELOG entries in one or two lines, and that the checks
   passed. Say that nothing is merged or published, and that after they merge it, `/release`
   opens the pull request into `main`.

## Release (`/release`, after Prepare is merged)

1. **Check `dev`.** On `origin/dev`:
   ```sh
   git switch --detach origin/dev
   node scripts/release.mjs check "$devVersion"    # CHANGELOG section and version agree
   npm view "kharbasha@$devVersion" version          # must fail with E404: not published yet
   git log --oneline origin/main..origin/dev          # what main will get
   ```
   Read the CI status of the `dev` head commit:
   `gh api "repos/ahmed-al-hatem/kharbasha/commits/$(git rev-parse origin/dev)/check-runs" --jq '.check_runs[] | "\(.name) \(.conclusion)"'`.
   If `checks` failed, stop and report it. If commits landed on `dev` after the prepare
   pull request and change what users get, say so: the owner may want them in the
   CHANGELOG first (a small follow-up pull request into `dev`).

2. **Open the pull request from `dev` into `main`.**
   ```sh
   gh api repos/ahmed-al-hatem/kharbasha/pulls \
     -f base=main -f head=dev -f title="Release $devVersion" \
     -F body=@/tmp/kharbasha-release-body.md --jq .html_url
   ```
   Write the body first with the CHANGELOG section (`node scripts/release.mjs notes "$devVersion"`),
   the commit list from step 1, the `dev` CI result, and this line: "Merge with **Create a
   merge commit**. Merging publishes `kharbasha@<version>` to npm, creates `v<version>` and
   the GitHub Release, and deploys the docs site. Nothing is published before the merge."

3. **Stop and report** in Arabic, in a few lines: the pull request link, the version, and
   that merging it with a merge commit is what publishes. Nothing is merged, tagged or
   published yet.

## After the merge (only if the owner asks you to check)

Read the run with `gh run list --workflow release.yml --limit 3` and `gh run view <id>`.
Confirm `npm view kharbasha version` shows the new version and `gh release view v<new>`
exists. If the run failed, re-running it is safe: every step skips what already exists.
Do not publish by hand.

`main` gets a merge commit that `dev` does not have. That is expected and needs no sync:
the next `Release` pull request merges cleanly as long as nothing else lands on `main`
directly. If something does (for example a Dependabot security pull request into `main`),
bring it into `dev` with a pull request from `main` into `dev` before the next release.
