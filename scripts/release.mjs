#!/usr/bin/env node
// Release helper for the kharbasha CLI. Used by the /release Claude Code skill
// (.claude/skills/release) and by .github/workflows/release.yml.
//
//   node scripts/release.mjs version            print the CLI version
//   node scripts/release.mjs next <bump>        print the next version (patch|minor|major)
//   node scripts/release.mjs bump <bump>        write the next version everywhere it is shown
//   node scripts/release.mjs check [version]    CHANGELOG has a dated, non-empty section for it
//   node scripts/release.mjs notes [version]    print that CHANGELOG section (release notes)
//
// It never commits, tags, pushes or publishes.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cliPackage = "packages/cli/package.json";

// Places outside packages/cli that show the current version. Each pattern
// must match exactly once, so a moved or reworded line fails loudly.
const versionMentions = [
  ["README.md", (v) => `**Version ${v}.**`],
  ["apps/docs/app/page.tsx", (v) => `Version ${v} ·`],
  [".github/ISSUE_TEMPLATE/bug_report.yml", (v) => `placeholder: kharbasha ${v} ·`],
  ["CLAUDE.md", (v) => `packages/cli/kharbasha-${v}.tgz`],
];

const semver = /^(\d+)\.(\d+)\.(\d+)$/;

export function nextVersion(current, bump) {
  const match = semver.exec(current);
  if (!match) throw new Error(`Version ${current} is not plain x.y.z`);
  const [major, minor, patch] = match.slice(1).map(Number);
  if (bump === "major") return `${major + 1}.0.0`;
  if (bump === "minor") return `${major}.${minor + 1}.0`;
  if (bump === "patch") return `${major}.${minor}.${patch + 1}`;
  throw new Error(`Bump must be patch, minor or major, not "${bump}"`);
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Returns the body of "## <version> · <date>", or null when the heading is missing.
export function changelogSection(changelog, version) {
  const lines = changelog.split("\n");
  const heading = new RegExp(`^## ${escape(version)} · \\d{4}-\\d{2}-\\d{2}\\s*$`);
  const start = lines.findIndex((line) => heading.test(line));
  if (start === -1) return null;
  let end = lines.findIndex((line, index) => index > start && line.startsWith("## "));
  if (end === -1) end = lines.length;
  return lines.slice(start + 1, end).join("\n").trim();
}

export function replaceOnce(text, from, to, file) {
  const count = text.split(from).length - 1;
  if (count !== 1) throw new Error(`${file}: expected "${from}" once, found it ${count} times`);
  return text.replace(from, () => to);
}

const read = (file) => readFileSync(join(root, file), "utf8");
const write = (file, text) => writeFileSync(join(root, file), text);
const currentVersion = () => JSON.parse(read(cliPackage)).version;

function bump(kind) {
  const from = currentVersion();
  const to = nextVersion(from, kind);
  const pkg = read(cliPackage);
  write(cliPackage, replaceOnce(pkg, `"version": "${from}"`, `"version": "${to}"`, cliPackage));
  for (const [file, mention] of versionMentions)
    write(file, replaceOnce(read(file), mention(from), mention(to), file));
  return to;
}

function check(version) {
  const body = changelogSection(read("CHANGELOG.md"), version);
  if (body === null) throw new Error(`CHANGELOG.md has no "## ${version} · YYYY-MM-DD" heading`);
  if (body === "") throw new Error(`CHANGELOG.md section ${version} is empty`);
  if (/^## Unreleased/m.test(read("CHANGELOG.md")))
    throw new Error('CHANGELOG.md still has an "## Unreleased" heading; move it into the release section');
  if (currentVersion() !== version)
    throw new Error(`${cliPackage} is ${currentVersion()}, not ${version}`);
  return body;
}

function main([command, arg]) {
  switch (command) {
    case "version":
      return currentVersion();
    case "next":
      return nextVersion(currentVersion(), arg);
    case "bump":
      return bump(arg);
    case "check":
      check(arg ?? currentVersion());
      return `CHANGELOG.md and ${cliPackage} are ready for ${arg ?? currentVersion()}`;
    case "notes":
      return check(arg ?? currentVersion());
    default:
      throw new Error("Usage: release.mjs version | next <bump> | bump <bump> | check [v] | notes [v]");
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (error) {
    console.error(`release: ${error.message}`);
    process.exit(1);
  }
}
