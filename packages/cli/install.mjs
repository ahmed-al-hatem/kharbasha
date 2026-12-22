import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, posix } from "node:path";
import { execFileSync } from "node:child_process";
import { platform } from "node:process";

/** @typedef {ReturnType<typeof import('./generate.mjs').generate>[number]} Item */
/** @typedef {{style: string,baseColor:string,cssVariables:boolean,rtl:boolean,aliases:Record<string,string>}} Config */
/** @param {string} path */
const read = (path) => readFileSync(path, "utf8");
/** @param {string} path */
const json = (path) => JSON.parse(read(path));

/** @param {string[]} requested @param {(name:string)=>Item} readItem */
export function resolveItems(requested, readItem) {
  /** @type {Map<string, Item>} */
  const found = new Map();
  const pending = new Set();
  /** @param {string} key */
  function visit(key) {
    if (!/^[a-z][a-z0-9-]*$/.test(key))
      throw Error("Invalid registry name: " + key);
    if (found.has(key)) return;
    if (pending.has(key)) throw Error("Circular registry dependency: " + key);
    pending.add(key);
    const item = readItem(key);
    if (item?.name !== key) throw Error("Unknown component: " + key);
    item.registryDependencies.forEach(visit);
    pending.delete(key);
    found.set(key, item);
  }
  requested.forEach(visit);
  return [...found.values()];
}

/** @param {string} root @param {string} path */
function within(root, path) {
  let dest = root;
  for (const part of path.split("/")) {
    if (!/^[a-zA-Z0-9_@-][a-zA-Z0-9_@.()-]*$/.test(part))
      throw Error("Invalid project path: " + path);
    dest = join(dest, part);
    if (lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink())
      throw Error("Symlink in project path: " + path);
  }
  return dest;
}

/** @param {string} root @param {Record<string,string>} deps @param {boolean} rtl */
function defaultConfig(root, deps, rtl) {
  const prefix = deps["@remix-run/react"]
    ? "app/"
    : existsSync(join(root, "src"))
      ? "src/"
      : "";
  return {
    style: "paper",
    baseColor: "ink",
    cssVariables: true,
    rtl,
    aliases: {
      components: prefix + "components/ui",
      lib: prefix + "lib",
      styles: prefix + "styles/kharbasha",
      providers: prefix + "providers",
    },
  };
}

/** @param {string} from @param {string} to */
function relative(from, to) {
  const value = posix.relative(posix.dirname(from), to);
  return value.startsWith(".") ? value : "./" + value;
}

/** @param {Config} config @param {string} path */
function relocate(config, path) {
  const [alias, ...rest] = path.split("/");
  const base = config.aliases[alias];
  if (!base) throw Error("Missing alias " + alias);
  return [base, ...rest].join("/");
}

// surface.css overrides these on tinted fills, so static mode keeps the variable
// and uses the resolved color as its fallback.
const scoped = ["ring", "link", "muted-foreground"];

/** Preserve token-only component source and Tailwind's layout scale. Resolve
 * semantic paint roles once per install for both CSS color schemes.
 * @param {string} css @param {{light:Record<string,string>, dark:Record<string,string>}} tokens */
function staticColors(css, { light, dark }) {
  return css
    .replace(/^\s*--([\w-]+): #[\da-f]+;.*$/gm, (line, key) =>
      key in light ? "" : line,
    )
    .replace(/var\(--([\w-]+)\)/g, (ref, key) => {
      if (!light[key] || !dark[key]) return ref;
      const color = "light-dark(" + light[key] + ", " + dark[key] + ")";
      return scoped.includes(key) ? "var(--" + key + ", " + color + ")" : color;
    });
}

/** @param {string} root @param {string[]} packages */
function installDependencies(root, packages) {
  if (!packages.length) return;
  const manager = existsSync(join(root, "pnpm-lock.yaml"))
    ? "pnpm"
    : existsSync(join(root, "yarn.lock"))
      ? "yarn"
      : "npm";
  const args = [manager === "npm" ? "install" : "add", ...packages];
  // No project-supplied shell commands. Only bundled registry package names enter args.
  execFileSync(manager, args, {
    cwd: root,
    stdio: "inherit",
    shell: platform === "win32",
  });
}

/** @param {string} root @param {string[]} args @param {(name:string)=>Item} lookup */
export function install(root, args, lookup) {
  const [action, ...flags] = args;
  const names = flags.filter((s) => !s.startsWith("--"));
  const init = action === "init";
  const options = init
    ? ["--rtl", "--no-css-variables", "--no-install"]
    : ["--no-install"];
  if (
    (init ? names.length !== 0 : action !== "add" || !names.length) ||
    flags.some((x) => x.startsWith("--") && !options.includes(x))
  ) {
    throw Error(
      "Usage: kharbasha init [--rtl] [--no-css-variables] [--no-install] | add <component...> [--no-install]",
    );
  }
  const manifest = json(within(root, "package.json"));
  const deps = { ...manifest.dependencies, ...manifest.devDependencies };
  const configPath = within(root, "components.json");
  const existing = existsSync(configPath);
  if (!existing && !init) throw Error("Run kharbasha init first.");
  /** @type {Config} */
  const config = existing
    ? json(configPath)
    : defaultConfig(root, deps, flags.includes("--rtl"));
  if (!existing && flags.includes("--no-css-variables"))
    config.cssVariables = false;
  if (
    config.style !== "paper" ||
    config.baseColor !== "ink" ||
    typeof config.rtl !== "boolean" ||
    typeof config.cssVariables !== "boolean"
  )
    throw Error(
      "Expected paper style, ink baseColor and boolean rtl and cssVariables.",
    );
  for (const alias of ["components", "styles", "providers", "lib"])
    within(root, config.aliases[alias]);
  const items = resolveItems(["base", ...names], lookup);
  const base = items[0].files.find((f) => f.path === "styles/tokens.json");
  if (!base) throw Error("Missing base tokens.");
  const tokens = JSON.parse(base.content);
  const depsNeeded = [...new Set(items.flatMap((i) => i.dependencies))].filter(
    (pkg) => !deps[pkg.slice(0, pkg.lastIndexOf("@"))],
  );
  /** @type {Map<string,string>} */
  const writes = new Map();
  const kept = [];
  if (!existing) writes.set(configPath, JSON.stringify(config, null, 2) + "\n");
  const defaultProvider = within(
    root,
    relocate(config, "providers/kharbasha.tsx"),
  );
  if (!existsSync(defaultProvider)) {
    const direction = config.rtl ? "rtl" : "ltr";
    writes.set(
      defaultProvider,
      [
        '"use client"',
        'import { DirectionProvider, ThemeProvider, type Direction } from "./index"',
        'import type { ReactNode } from "react"',
        'export function KharbashaProvider({ children, dir = "' +
          direction +
          '" }: { children: ReactNode; dir?: Direction }) {',
        "  return <ThemeProvider><DirectionProvider dir={dir}>{children}</DirectionProvider></ThemeProvider>",
        "}",
        "",
      ].join("\n"),
    );
  }
  const styleImports = new Set([
    '@import "tailwindcss";',
    '@import "./tokens.css";',
    '@import "./base.css";',
  ]);
  for (const item of items)
    for (const { path, content } of item.files) {
      const target = relocate(config, path);
      const dest = within(root, target);
      if (path.endsWith(".css"))
        styleImports.add('@import "./' + posix.basename(path) + '";');
      let value = content;
      if (path.endsWith(".css") && !config.cssVariables)
        value = staticColors(value, tokens);
      if (/\.tsx?$/.test(path)) {
        value = value.replace(
          /(\b(?:from|import)\s*['"])(\.[^'"]+)(['"])/g,
          (_, prefix, id, suffix) => {
            const ref = relocate(config, posix.join(posix.dirname(path), id));
            return prefix + relative(target, ref) + suffix;
          },
        );
      }
      if (existsSync(dest)) {
        if (read(dest) !== value) kept.push(target);
      } else writes.set(dest, value);
    }
  const style = relocate(config, "styles/index.css");
  const sheet = within(root, style);
  const marker = "/* kharbasha:components */";
  const entry = existsSync(sheet)
    ? read(sheet)
    : marker +
      "\n" +
      ["components", "lib", "providers"]
        .map(
          (alias) =>
            '@source "' + relative(style, config.aliases[alias]) + '";',
        )
        .join("\n") +
      "\n";
  if (!entry.includes(marker))
    throw Error(
      "Existing " +
        style +
        " lacks the managed import marker. Choose another styles path.",
    );
  const missing = [...styleImports].filter((line) => !entry.includes(line));
  if (missing.length)
    writes.set(sheet, entry.replace(marker, [...missing, marker].join("\n")));
  if (!flags.includes("--no-install")) installDependencies(root, depsNeeded);
  for (const [dest, value] of writes) {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, value, { flag: dest === sheet ? "w" : "wx" });
  }
  return { config, kept, depsNeeded, style, files: writes.size };
}
