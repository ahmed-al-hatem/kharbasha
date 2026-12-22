import { test } from "node:test";
import assert from "node:assert/strict";
import { changelogSection, nextVersion, replaceOnce } from "./release.mjs";

test("nextVersion bumps each part and resets the lower ones", () => {
  assert.equal(nextVersion("0.2.1", "patch"), "0.2.2");
  assert.equal(nextVersion("0.2.1", "minor"), "0.3.0");
  assert.equal(nextVersion("0.2.1", "major"), "1.0.0");
  assert.throws(() => nextVersion("0.2.1", "beta"), /patch, minor or major/);
  assert.throws(() => nextVersion("1.0.0-rc.1", "patch"), /plain x\.y\.z/);
});

const changelog = `# Changelog

Intro.

## 0.3.0 · 2027-01-05

### CLI

- New thing.

## 0.2.1 · 2026-12-22

Updated libraries.
`;

test("changelogSection returns one version's body", () => {
  assert.equal(changelogSection(changelog, "0.3.0"), "### CLI\n\n- New thing.");
  assert.equal(changelogSection(changelog, "0.2.1"), "Updated libraries.");
  assert.equal(changelogSection(changelog, "0.2.0"), null);
  // A dot in the version must not match any character.
  assert.equal(changelogSection(changelog, "0x3.0"), null);
});

test("replaceOnce refuses a missing or repeated mention", () => {
  assert.equal(replaceOnce("Version 0.2.1 ·", "0.2.1", "0.2.2", "f"), "Version 0.2.2 ·");
  assert.throws(() => replaceOnce("none", "0.2.1", "0.2.2", "f"), /found it 0 times/);
  assert.throws(() => replaceOnce("0.2.1 0.2.1", "0.2.1", "0.2.2", "f"), /found it 2 times/);
});
