import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
import { defaultTheme, themes } from "@kharbasha/tokens/themes";
import { pages, slugs } from "../app/catalog.ts";
import {
  buildTheme,
  deserialize,
  edit,
  fromQuery,
  initial,
  serialize,
  themeBootstrap,
  toQuery,
} from "../app/themes/state.ts";
test("each route has a real demo, source registry, props and usage", () => {
  assert.equal(new Set(slugs).size, 41);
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
test("the themes page is listed and searchable", () => {
  assert.ok(pages.some(([href]) => href === "/themes"));
  for (const [href] of pages.filter(([href]) => !href.startsWith("/components/")))
    assert.ok(existsSync("app" + href + "/content.mdx"), href);
});
test("presets resolve to their own tokens and need no storage by default", () => {
  assert.equal(themes.length, 4);
  for (const { name, dark } of themes) {
    const choice = { ...initial, base: name };
    const { tokens } = buildTheme(choice);
    assert.deepEqual(tokens, dark);
    const raw = serialize(choice, tokens);
    if (name === defaultTheme) assert.equal(raw, null);
    else assert.deepEqual(deserialize(raw), choice);
  }
});
test("colors follow an edited paper until they are edited too", () => {
  const paper = edit(initial, "paper", "#1f1428");
  assert.equal(buildTheme(paper).seeds.card, undefined);
  assert.equal(buildTheme(paper).seeds.marker, themes[0].seeds.marker);
  const card = edit(paper, "card", themes[0].seeds.card);
  assert.equal(buildTheme(card).seeds.card, themes[0].seeds.card);
  const back = edit(edit(initial, "marker", "#ffffff"), "marker", themes[0].seeds.marker);
  assert.deepEqual(back.edits, {});
});
test("shared links round-trip and drop anything that is not a known color", () => {
  const choice = edit({ ...initial, base: "mulberry", name: "plum" }, "paper", "#1f1428");
  assert.deepEqual(fromQuery(toQuery(choice)), choice);
  assert.equal(fromQuery("?utm_source=x"), null);
  assert.deepEqual(
    fromQuery("?theme=nope&name=../x&paper=red;}body{&blue=%23fff&constructor=112233&card=%2311223344"),
    initial,
  );
  assert.deepEqual(deserialize("{"), initial);
  assert.deepEqual(deserialize('{"base":1,"edits":{"paper":["#112233"]}}'), initial);
});
test("the head script only lets known tokens with hex values into CSS", () => {
  function run(stored) {
    let style = null;
    const window = {};
    vm.runInNewContext(themeBootstrap, {
      window,
      localStorage: { getItem: () => stored },
      addEventListener() {},
      document: {
        getElementById: () => style,
        createElement: () => ({ remove() { style = null; } }),
        head: { appendChild(node) { style = node; } },
      },
    });
    const first = style?.textContent ?? null;
    window.khPaintTheme(null);
    assert.equal(style, null);
    return first;
  }
  assert.equal(run(null), null);
  assert.equal(run("nonsense"), null);
  const tokens = {
    paper: "#112233",
    backdrop: "#11223399",
    card: "#112233}body{display:none",
    ink: "url(//x)",
    evil: "#112233",
  };
  assert.equal(
    run(JSON.stringify({ tokens })),
    ":root.dark{--paper:#112233;--backdrop:#11223399;}",
  );
  assert.ok(!themeBootstrap.includes("</"));
});
