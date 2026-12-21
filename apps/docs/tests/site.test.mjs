import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { slugs } from "../app/catalog.ts";
test("each route has a real demo, source registry, props and usage", () => {
  assert.equal(new Set(slugs).size, 37);
  for (const slug of slugs) {
    const doc = readFileSync("../../docs/" + slug + ".md", "utf8");
    assert.ok(doc.includes("|") && doc.includes("```"), slug);
    assert.ok(existsSync("../../registry/" + slug + ".json"), slug);
    assert.ok(
      readFileSync("app/demos.tsx", "utf8").includes("/examples/" + slug + '"'),
      slug,
    );
    assert.ok(existsSync("../../examples/" + slug + ".tsx"), slug);
  }
});
