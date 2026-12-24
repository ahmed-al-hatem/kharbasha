import process from "node:process";
import { performance } from "node:perf_hooks";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as library from "../tokens/themes.mjs";
import { generate } from "./generate.mjs";
import { fingerprint, install, resolveItems } from "./install.mjs";
import { inlinedColors } from "./theme.mjs";

const registry = generate();
const lookup = (key) => registry.find((item) => item.name === key);

function app(t, framework = "next") {
  const dir = mkdtempSync(join(tmpdir(), "kharbasha-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const prefix =
    framework === "vite"
      ? "src/"
      : framework === "@remix-run/react"
        ? "app/"
        : "";
  mkdirSync(join(dir, prefix, "app"), { recursive: true });
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify({
      dependencies: { react: "^19.0.0", [framework]: "latest" },
    }),
  );
  return {
    dir,
    prefix,
    read: (name) => readFileSync(join(dir, prefix, name), "utf8"),
    write: (name, text) => writeFileSync(join(dir, prefix, name), text),
    config: () => JSON.parse(readFileSync(join(dir, "components.json"), "utf8")),
    run: (...args) => install(dir, [...args, "--no-install"], lookup, library),
  };
}

for (const framework of ["next", "vite", "@remix-run/react"]) {
  test(
    framework + " scaffolds token source, providers and registry components",
    (t) => {
      const { run, read } = app(t, framework);
      const result = run("init", "--rtl");
      assert.ok(
        result.depsNeeded.some((pkg) => pkg.startsWith("tailwindcss@4.")),
      );
      assert.match(read("providers/kharbasha.tsx"), /dir = "rtl"/);
      assert.match(read("styles/kharbasha/tokens.css"), /@theme inline/);
      assert.match(
        read("styles/kharbasha/index.css"),
        /@source "..\/..\/components\/ui";/,
      );
      assert.match(read("lib/utils.ts"), /function cn/);
      const items = run("add", "dialog", "button", "button");
      assert.ok(
        items.depsNeeded.some((pkg) =>
          pkg.startsWith("class-variance-authority@"),
        ),
      );
      assert.match(
        read("components/ui/dialog.tsx"),
        /from "..\/..\/providers"/,
      );
      assert.match(
        read("components/ui/button.tsx"),
        /from "..\/..\/lib\/utils"/,
      );
      assert.equal(
        read("styles/kharbasha/index.css").match(/button\.css/g).length,
        1,
      );
      assert.equal(run("add", "dialog", "button").files, 0);
    },
  );
}
test("configured paths and static colors work without losing editor changes", (t) => {
  const { dir, run, read } = app(t);
  const config = {
    style: "paper",
    baseColor: "ink",
    rtl: false,
    cssVariables: false,
    aliases: {
      lib: "common/lib",
      styles: "styles",
      providers: "providers",
      components: "widgets",
    },
  };
  writeFileSync(join(dir, "components.json"), JSON.stringify(config));
  run("init");
  run("add", "button");
  assert.match(read("widgets/button.tsx"), /from "..\/common\/lib\/utils"/);
  assert.doesNotMatch(read("styles/tokens.css"), /var\(--primary\)/);
  assert.match(read("styles/tokens.css"), /--color-primary: light-dark\(/);
  writeFileSync(join(dir, "widgets/button.tsx"), "local work");
  assert.deepEqual(run("add", "button").kept, ["widgets/button.tsx"]);
  assert.equal(read("widgets/button.tsx"), "local work");
});
test("every component and its dependencies resolve", (t) => {
  const { run } = app(t);
  run("init");
  for (const item of registry) run("add", item.name);
});
test("orders nested dependencies once, rejects cycles", () => {
  const nodes = { a: ["b", "c"], b: ["c"], c: [] };
  const get = (name) => ({ name, registryDependencies: nodes[name] });
  assert.deepEqual(
    resolveItems(["a", "b"], get).map((x) => x.name),
    ["c", "b", "a"],
  );
  nodes.c = ["a"];
  assert.throws(() => resolveItems(["a"], get), /Circular/);
});
test("rejects bad names and escaping configuration before writing", (t) => {
  const { dir, run } = app(t);
  assert.throws(() => run("add", "dialog"), /init first/);
  const { config } = run("init");
  assert.throws(() => run("add", "button", "../x"), /Invalid registry/);
  assert.throws(() => run("add", "button", "unknown"), /Unknown/);
  assert.equal(existsSync(join(dir, "components/ui/button.tsx")), false);
  config.aliases.components = "../escaped";
  writeFileSync(join(dir, "components.json"), JSON.stringify(config));
  assert.throws(() => run("add", "button"), /Invalid project path/);
  if (process.platform !== "win32") {
    symlinkSync(tmpdir(), join(dir, "escape"));
    config.aliases.components = "escape";
    writeFileSync(join(dir, "components.json"), JSON.stringify(config));
    assert.throws(() => run("add", "button"), /Symlink/);
  }
});

const styles = "styles/kharbasha/";
const dark = (name) => library.themes.find((theme) => theme.name === name).dark;
const position = (css, name) => css.indexOf('@import "./' + name + '.css";');
const count = (text, part) => text.split(part).length - 1;
const seeds = { paper: "#102030", marker: "#ffcc00" };

test("init and theme apply presets after the tokens and swap cleanly", (t) => {
  const { run, read, config } = app(t);
  const result = run("init", "--theme", "chalkboard");
  assert.equal(result.theme, "chalkboard");
  assert.equal(config().theme, "chalkboard");
  assert.match(read(styles + "theme.css"), /Theme: chalkboard\./);
  assert.match(read(styles + "theme.css"), /--background: #1d2f29;/);
  assert.doesNotMatch(read(styles + "theme.css"), /:root|@theme/);
  const tokens = read(styles + "tokens.css");
  let index = read(styles + "index.css");
  assert.ok(position(index, "theme") > position(index, "tokens"));

  assert.equal(run("theme", "chalkboard").files, 0);
  assert.equal(run("theme", "mulberry").files, 2);
  assert.equal(config().theme, "mulberry");
  assert.match(read(styles + "theme.css"), /--background: #271d33;/);
  assert.equal(read(styles + "tokens.css"), tokens);
  assert.equal(read(styles + "index.css"), index);

  run("add", "button", "card");
  index = read(styles + "index.css");
  assert.equal(count(index, "theme.css"), 1);
  assert.ok(position(index, "theme") > position(index, "tokens"));
  assert.ok(position(index, "button") > 0);
  assert.equal(config().theme, "mulberry");
  assert.equal(run("init").files, 0);
});

test("theme keeps custom index.css content and repairs the import order", (t) => {
  const { run, read, write } = app(t);
  run("init");
  const custom =
    '/* @import "./theme.css"; */\n@import "./mine.css";\n' +
    read(styles + "index.css").replaceAll('"', "'") +
    ".dark { --paper: #000000; }\n";
  write(styles + "index.css", custom);
  run("theme", "charcoal");
  const line = '@import "./theme.css";\n';
  const applied = read(styles + "index.css");
  const at = applied.lastIndexOf(line);
  assert.equal(applied.slice(0, at) + applied.slice(at + line.length), custom);
  assert.ok(at > applied.indexOf("@import './tokens.css'"));

  write(
    styles + "index.css",
    line + applied.slice(0, at) + applied.slice(at + line.length),
  );
  run("add", "badge");
  const repaired = read(styles + "index.css");
  assert.equal(repaired.replace("@import \"./badge.css\";\n", ""), applied);
});

test("theme.css with local edits needs --force", (t) => {
  const { run, read, write, config } = app(t);
  run("init", "--theme", "chalkboard");
  const file = styles + "theme.css";
  const edited = read(file).replace("#1d2f29", "#000000");
  write(file, edited);
  assert.throws(() => run("theme", "mulberry"), /local edits.*--force/);
  assert.throws(() => run("theme", "chalkboard"), /--force/);
  assert.equal(read(file), edited);
  assert.equal(config().theme, "chalkboard");
  run("add", "button");
  assert.equal(read(file), edited);
  run("theme", "mulberry", "--force");
  assert.match(read(file), /#271d33/);
  // Git may check the file out with Windows line endings.
  write(file, read(file).replaceAll("\n", "\r\n"));
  assert.equal(run("theme", "mulberry").files, 0);
  run("theme", "charcoal");
  write(file, ".dark {}\n");
  assert.throws(() => run("theme", "charcoal"), /--force/);
});

test("custom themes read a JSON file and store their seeds", (t) => {
  const { dir, run, read, config } = app(t);
  const file = join(dir, "mine.json");
  writeFileSync(file, "\uFEFF" + JSON.stringify({ name: "my-theme", seeds }));
  const before = run("init").config;
  writeFileSync(
    join(dir, "components.json"),
    JSON.stringify({ $schema: "x", ...before, extra: { a: 1 } }),
  );
  assert.equal(run("theme", "./mine.json").theme, "my-theme");
  const theme = { name: "my-theme", seeds };
  assert.deepEqual(config(), { $schema: "x", ...before, extra: { a: 1 }, theme });
  assert.match(
    readFileSync(join(dir, "components.json"), "utf8"),
    /^\{\n {2}"\$schema"/,
  );
  assert.match(read(styles + "theme.css"), /Theme: my-theme\.[^]*--paper: #102030;/);
  assert.equal(run("theme", file).files, 0);
  assert.equal(run("theme").list.custom, "my-theme");

  // A fresh checkout with only components.json gets the recorded theme.
  rmSync(join(dir, "styles"), { recursive: true });
  run("init");
  assert.match(read(styles + "theme.css"), /--paper: #102030;/);
  assert.ok(position(read(styles + "index.css"), "theme") > 0);
});

test("rejects invalid theme input before writing", (t) => {
  const { dir, run } = app(t);
  assert.throws(() => run("theme", "chalkboard"), /init first/);
  const bad = (text, pattern) => {
    writeFileSync(join(dir, "bad.json"), text);
    assert.throws(() => run("init", "--theme", "bad.json"), pattern);
    assert.equal(existsSync(join(dir, "components.json")), false);
  };
  bad("{", /Cannot read bad\.json as JSON/);
  bad("[]", /must be an object/);
  bad("null", /must be an object/);
  bad(JSON.stringify({ name: "My Theme", seeds }), /needs a "name"/);
  bad(JSON.stringify({ name: "a */ b", seeds }), /needs a "name"/);
  bad(JSON.stringify({ name: "x" }), /needs a "seeds"/);
  bad(JSON.stringify({ name: "x", seeds: { paper: "#111111" } }), /paper and marker/);
  bad(JSON.stringify({ name: "x", seeds: { ...seeds, ink: "red" } }), /#rrggbb color for ink/);
  bad(JSON.stringify({ name: "x", seeds: { ...seeds, inkk: "#ffffff" } }), /Unknown theme color: inkk/);
  bad(" ".repeat(70_000), /too large/);
  assert.throws(() => run("init", "--theme", "nope"), /Unknown theme: nope\. Choose midnight, chalkboard/);
  assert.throws(() => run("init", "--theme", "Nope"), /Invalid theme name/);
  assert.throws(() => run("init", "--theme", "./nope.json"), /not found/);
  assert.throws(() => run("init", "--theme", "./app"), /not a file/);
  for (const args of [
    ["init", "--theme"],
    ["init", "--theme", "--rtl"],
    ["init", "--force"],
    ["add", "button", "--theme", "mulberry"],
    ["theme", "mulberry", "charcoal"],
    ["theme", "mulberry", "--list"],
    ["theme", "--rtl"],
    ["toString"],
    [],
  ])
    assert.throws(() => run(...args), /^Error: Usage: .*theme/);
  assert.equal(existsSync(join(dir, "components.json")), false);
  if (process.platform !== "win32") {
    run("init");
    symlinkSync(join(dir, "package.json"), join(dir, styles, "theme.css"));
    assert.throws(() => run("theme", "mulberry", "--force"), /Symlink/);
  }
});

test("lists presets and marks the current one", (t) => {
  const { run, read, write } = app(t);
  const current = (...args) =>
    run("theme", ...args).list.themes.filter((x) => x.current).map((x) => x.name);
  assert.deepEqual(current(), []);
  assert.equal(run("theme").list.themes.length, library.themes.length);
  run("init");
  assert.deepEqual(current("--list"), ["midnight"]);
  write(
    styles + "tokens.css",
    read(styles + "tokens.css").replaceAll(dark("midnight").paper, "#2a2620"),
  );
  assert.deepEqual(current(), []);
  run("theme", "mulberry");
  assert.deepEqual(current(), ["mulberry"]);
});

test("static colors use the chosen theme in every stylesheet and later copies", (t) => {
  for (const theme of ["mulberry", "custom.json"]) {
    const { dir, run, read, config } = app(t);
    writeFileSync(
      join(dir, "custom.json"),
      JSON.stringify({ name: "custom", seeds }),
    );
    const colors = theme === "mulberry" ? dark(theme) : library.createDark(seeds);
    run("init", "--theme", theme, "--no-css-variables");
    assert.ok(config().theme);
    assert.equal(existsSync(join(dir, styles, "theme.css")), false);
    assert.doesNotMatch(read(styles + "index.css"), /theme\.css/);
    for (const item of registry) run("add", item.name);
    const primary = "light-dark(#fee580, " + colors.primary + ")";
    assert.ok(read(styles + "tokens.css").includes("--color-primary: " + primary));
    const allowed = new Set(Object.values(colors));
    let found = 0;
    for (const name of readdirSync(join(dir, styles)))
      if (name.endsWith(".css"))
        for (const [, night] of read(styles + name).matchAll(
          /light-dark\([^,]+, ([^)]+)\)/g,
        )) {
          found++;
          assert.ok(allowed.has(night), name + " " + night);
        }
    assert.ok(found > 100);
    assert.throws(() => run("theme", "charcoal"), /cssVariables: false/);
    assert.throws(() => run("init", "--theme", "charcoal"), /cssVariables: false/);
    assert.equal(run("init", "--theme", theme).files, 0);
  }
});

test("static projects without a recorded theme keep their installed colors", (t) => {
  const { run, read, write } = app(t);
  run("init", "--no-css-variables");
  write(
    styles + "tokens.css",
    read(styles + "tokens.css").replaceAll(dark("midnight").border, "#fcfaf5"),
  );
  run("add", "card");
  assert.match(read(styles + "card.css"), /light-dark\(#2a2620, #fcfaf5\)/);
  assert.doesNotMatch(read(styles + "card.css"), /#b9c3e6/);
});

test("a 0.1.0 project receives the colors and stylesheet it lacks", (t) => {
  const { dir, run, read, write } = app(t);
  run("init");
  run("add", "input-otp");
  // 0.1.0 had no surface.css and no note-ink color.
  rmSync(join(dir, styles, "surface.css"));
  const strip = (name, pattern) =>
    write(styles + name, read(styles + name).replaceAll(pattern, ""));
  strip("index.css", '@import "./surface.css";\n');
  strip("tokens.css", /.*note-ink.*\n/g);
  const tokens = read(styles + "tokens.css");
  const rule = / {2}\.kh-otp-marker:not[^}]*\}\n/;
  assert.match(read(styles + "input-otp.css"), rule);
  strip("input-otp.css", new RegExp(rule, "g"));
  write("lib/utils.ts", "local work");
  const result = run("theme", "midnight");
  assert.deepEqual(result.depsNeeded, []);
  assert.equal(result.files, 4);
  assert.match(read(styles + "surface.css"), /--on-surface/);
  assert.match(read(styles + "index.css"), /surface\.css/);
  const css = read(styles + "theme.css");
  assert.match(css, /:root \{\n {2}--note-ink: #2a2620;\n\}/);
  assert.match(css, /@theme inline \{\n {2}--color-note-ink: var\(--note-ink\);\n\}/);
  assert.match(css, rule);
  assert.ok(css.indexOf(":root") < css.indexOf(".dark {"));
  assert.equal(read(styles + "tokens.css"), tokens);
  assert.equal(read("lib/utils.ts"), "local work");
  assert.equal(run("theme", "midnight").files, 0);
});

test("add updates shared files untouched since an earlier release and keeps edited ones", (t) => {
  const { run, read, write } = app(t, "vite");
  run("init", "--rtl");
  // A project made with 0.2.2: its locale.tsx lacks the labels newer components use.
  const old = readFileSync(
    new URL("./fixtures/locale-0.2.2.tsx.txt", import.meta.url),
    "utf8",
  );
  write("lib/locale.tsx", old.replaceAll("\n", "\r\n"));
  const result = run("add", "pagination");
  assert.deepEqual(result.updated, ["src/lib/locale.tsx"]);
  assert.deepEqual(result.kept, []);
  assert.match(read("lib/locale.tsx"), /previousPage: "Go to previous page"/);
  assert.match(read("components/ui/pagination.tsx"), /messages\.previousPage/);
  assert.equal(run("add", "pagination").files, 0);
  // Edited copies are never replaced.
  write("lib/locale.tsx", old.replace('close: "Close"', 'close: "Dismiss"'));
  write("lib/utils.ts", read("lib/utils.ts").replaceAll("\n", "\r\n"));
  const again = run("add", "pagination");
  assert.deepEqual(again.updated, []);
  assert.deepEqual(again.kept, ["src/lib/locale.tsx"]);
  assert.match(read("lib/locale.tsx"), /"Dismiss"/);
  assert.match(read("lib/utils.ts"), /\r\n/);
});

test("released fingerprints keep earlier copies and cover only shared source", () => {
  const base = lookup("base");
  const locale = base.files.find((f) => f.path === "lib/locale.tsx");
  assert.ok(locale.released.length >= 2);
  assert.ok(locale.released.includes(fingerprint(locale.content)));
  for (const f of base.files)
    assert.equal(Boolean(f.released), /\.tsx?$/.test(f.path), f.path);
  for (const item of registry.filter((i) => i.name !== "base"))
    assert.ok(item.files.every((f) => f.released === undefined), item.name);
  assert.equal(
    fingerprint('import { cn } from "../../lib/utils";\r\n'),
    fingerprint('import { cn } from "../lib/utils";\n'),
  );
});

test("theme reads tokens.css in linear time and ignores commented-out tokens", (t) => {
  const { run, read, write } = app(t);
  run("init");
  const tokens = read(styles + "tokens.css");
  // Unclosed comments and brace-free text once took minutes at this size.
  const comments = "/*a".repeat(400_000);
  const text = "a".repeat(1_000_000);
  write(
    styles + "tokens.css",
    tokens.replaceAll(/.*note-ink.*\n/g, "/* $& */\n") + text + "{}" + text + comments,
  );
  const start = performance.now();
  run("theme", "midnight");
  assert.ok(performance.now() - start < 5_000);
  assert.match(read(styles + "theme.css"), /:root \{\n {2}--note-ink: #2a2620;\n\}/);
});

test("inlined colors are read in linear time", () => {
  const colors = { light: { paper: "#ffffff" }, dark: { paper: "#000000" } };
  const css =
    "--color-".repeat(200_000) + ";--color-paper: light-dark(#fcfaf5, #1a2036);";
  const start = performance.now();
  assert.deepEqual(inlinedColors(css, colors), {
    light: { paper: "#fcfaf5" },
    dark: { paper: "#1a2036" },
  });
  assert.ok(performance.now() - start < 5_000);
});
