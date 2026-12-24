import {
  copyFileSync,
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
} from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { argv } from "node:process";
import { fingerprint, updatable } from "./install.mjs";

const root = fileURLToPath(new URL("../ui/src/", import.meta.url));
const ui = JSON.parse(readFileSync(join(root, "../package.json"), "utf8"));
/** @type {Record<string,string>} */
const versions = {
  ...ui.dependencies,
  tailwindcss: ui.devDependencies.tailwindcss,
};
/** @param {string} path */
function source(path) {
  return readFileSync(join(root, path), "utf8");
}
/** @param {string} subdir */
function sources(subdir) {
  return readdirSync(join(root, subdir))
    .filter((f) => /^[\w-]+\.tsx?$/.test(f))
    .sort()
    .map((f) => subdir + "/" + f);
}
/** @param {string} path @param {string} [content] */
function file(path, content = source(path)) {
  return {
    path,
    content,
    /** Fingerprints of every released copy, so `add` can update untouched ones.
     * @type {string[] | undefined} */
    released: undefined,
    type: path.endsWith(".css")
      ? "registry:style"
      : path.startsWith("components/")
        ? "registry:ui"
        : "registry:lib",
  };
}
/** @param {string} name @param {ReturnType<typeof file>[]} files */
function entry(name, files) {
  const base = name === "base";
  /** @type {Set<string>} */
  const peers = new Set(base ? [] : ["base"]);
  const deps = new Set(base ? ["tailwindcss"] : []);
  for (const { path, content } of files) {
    if (path.endsWith(".css")) continue;
    for (const [, id] of content.matchAll(
      /\b(?:import|from)\s*['"]([^'"]+)['"]/g,
    )) {
      if (id.startsWith(".")) {
        const target = posix.join(posix.dirname(path), id);
        if (target.startsWith("components/")) peers.add(posix.basename(target));
        continue;
      }
      const key = id
        .split("/")
        .slice(0, id.startsWith("@") ? 2 : 1)
        .join("/");
      if (["react", "react-dom"].includes(key)) continue;
      if (!versions[key])
        throw Error("Missing dependency in UI manifest: " + key);
      deps.add(key);
    }
  }
  return {
    name,
    type: base ? "registry:base" : "registry:ui",
    dependencies: [...deps].sort().map((k) => k + "@" + versions[k]),
    registryDependencies: [...peers].sort(),
    files,
  };
}

// The committed base item keeps every fingerprint it has held, so the list only
// grows: run the generator before each release commit, as CI already requires.
const committedBase = fileURLToPath(new URL("../../registry/base.json", import.meta.url));
/** @returns {Map<string, string[]>} */
function releasedFingerprints() {
  if (!existsSync(committedBase)) return new Map();
  /** @type {{files: {path: string, released?: string[]}[]}} */
  const item = JSON.parse(readFileSync(committedBase, "utf8"));
  return new Map(item.files.map((f) => [f.path, f.released ?? []]));
}

export function generate() {
  const history = releasedFingerprints();
  const base = entry("base", [
    ...[...sources("lib"), ...sources("providers"), "styles/fonts.ts"].map(
      (p) => file(p),
    ),
    file("styles/tokens.css", source("../../tokens/tokens.css")),
    file("styles/tokens.json", source("../../tokens/tokens.json")),
    file("styles/surface.css"),
    file(
      "styles/base.css",
      source("styles/tokens.css")
        .replace(/^@(?:import|source).*$/gm, "")
        .trim() + "\n",
    ),
  ]);
  for (const shared of base.files)
    if (updatable(shared.path))
      shared.released = [
        ...new Set([
          ...(history.get(shared.path) ?? []),
          fingerprint(shared.content),
        ]),
      ].sort();
  const entries = [base];
  for (const path of sources("components")) {
    const name = posix.parse(path).name;
    const files = [file(path)];
    const css = "styles/" + name + ".css";
    if (existsSync(join(root, css))) files.push(file(css));
    entries.push(entry(name, files));
  }
  for (const { name, registryDependencies } of entries) {
    for (const dep of registryDependencies) {
      if (!entries.some((e) => e.name === dep))
        throw Error(name + " imports unknown dependency " + dep);
    }
  }
  return entries;
}

if (argv[1] === fileURLToPath(import.meta.url)) {
  const out = fileURLToPath(
    new URL(
      argv.includes("--dist") ? "./dist/registry/" : "../../registry/",
      import.meta.url,
    ),
  );
  mkdirSync(out, { recursive: true });
  const entries = generate();
  for (const item of entries)
    writeFileSync(
      join(out, item.name + ".json"),
      JSON.stringify(item, null, 2) + "\n",
    );
  // The published package cannot depend on the private tokens package.
  if (argv.includes("--dist")) {
    const themes = fileURLToPath(new URL("./dist/themes/", import.meta.url));
    mkdirSync(themes, { recursive: true });
    for (const name of ["themes.mjs", "colors.mjs"])
      copyFileSync(
        fileURLToPath(new URL("../tokens/" + name, import.meta.url)),
        join(themes, name),
      );
  }
  console.log("Kharbasha · generated " + entries.length + " entries in " + out);
}
