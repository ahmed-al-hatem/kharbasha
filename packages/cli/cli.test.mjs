import process from "node:process";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { generate } from "./generate.mjs";
import { install, resolveItems } from "./install.mjs";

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
    run: (...args) => install(dir, [...args, "--no-install"], lookup),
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
