import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, posix } from "node:path";
import { execFileSync } from "node:child_process";
import { platform } from "node:process";
import {
  inlinedColors,
  isGenerated,
  loadTheme,
  orderThemeImport,
  renderTheme,
  resolveTheme,
} from "./theme.mjs";

/** @typedef {ReturnType<typeof import('./generate.mjs').generate>[number]} Item */
/** @typedef {{style: string,baseColor:string,cssVariables:boolean,rtl:boolean,aliases:Record<string,string>,theme?:import("./theme.mjs").ThemeRecord}} Config */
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

/** Matches the relative import specifiers that install rewrites for each project. */
const relativeImport = /(\b(?:from|import)\s*['"])(\.[^'"]+)(['"])/g;

/** Identifies a shared source file whatever the project's aliases or line endings,
 * so an untouched copy from an earlier release can be told apart from local edits.
 * @param {string} content */
export function fingerprint(content) {
  const text = content
    .replaceAll("\r\n", "\n")
    .replace(relativeImport, (_, prefix, _id, suffix) => prefix + "." + suffix);
  return createHash("sha256").update(text).digest("hex");
}

/** Shared source files (not styles) that a newer release may replace when untouched. */
export const updatable = (/** @type {string} */ path) => /\.tsx?$/.test(path);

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

/** @param {Item} base @returns {import("./theme.mjs").Colors} */
function baseColors(base) {
  const file = base.files.find((f) => f.path === "styles/tokens.json");
  if (!file) throw Error("Missing base tokens.");
  const { light, dark } = JSON.parse(file.content);
  return { light, dark };
}

/** @param {string} root @param {boolean} existing
 * @param {(name:string)=>Item} lookup @param {import("./theme.mjs").Library} library */
function listThemes(root, existing, lookup, library) {
  /** @type {Config|undefined} */
  const config = existing ? json(within(root, "components.json")) : undefined;
  const record = config?.theme;
  let current = typeof record === "string" ? record : undefined;
  if (config && record === undefined) {
    // Without a recorded theme, tokens.css decides. 0.1.0 shipped other colors.
    const path = within(root, relocate(config, "styles/tokens.css"));
    const paper = baseColors(lookup("base")).dark.paper;
    const css = existsSync(path) ? read(path) : "";
    const pattern = config.cssVariables
      ? /\.dark\s*\{[^}]*--paper:\s*(#[\da-f]+)/i
      : /--color-paper:\s*light-dark\([^,]*,\s*(#[\da-f]+)/i;
    if (pattern.exec(css)?.[1] === paper) current = library.defaultTheme;
  }
  return {
    themes: library.themes.map(({ name, label }) => ({
      name,
      label,
      current: name === current,
    })),
    custom: typeof record === "object" ? String(record.name) : undefined,
    initialized: existing,
  };
}

const USAGE =
  "Usage: kharbasha init [--theme <name|file.json>] [--force] [--rtl] [--no-css-variables] [--no-install]" +
  " | add <component...> [--no-install]" +
  " | theme [--list] | theme <name|file.json> [--force]";

/** @param {string[]} args */
function parse([action, ...rest]) {
  /** @type {Record<string,string[]>} */
  const allowed = {
    init: ["--rtl", "--no-css-variables", "--no-install", "--theme", "--force"],
    add: ["--no-install"],
    theme: ["--list", "--force", "--no-install"],
  };
  const options = Object.hasOwn(allowed, action) ? allowed[action] : [];
  /** @type {string[]} */
  const names = [];
  const flags = new Set();
  /** @type {string|undefined} */
  let theme;
  while (rest.length) {
    const [flag, ...inline] = String(rest.shift()).split("=");
    if (!flag.startsWith("--")) {
      names.push([flag, ...inline].join("="));
      continue;
    }
    if (!options.includes(flag) || (inline.length && flag !== "--theme"))
      throw Error(USAGE);
    if (flag === "--theme") {
      const value = inline.length ? inline.join("=") : rest.shift();
      if (!value || value.startsWith("--") || theme) throw Error(USAGE);
      theme = value;
    }
    flags.add(flag);
  }
  if (action === "theme") theme = names[0];
  const force = flags.has("--force");
  const valid =
    action === "init"
      ? !names.length && (!force || theme)
      : action === "add"
        ? names.length > 0
        : action === "theme" &&
          names.length <= 1 &&
          (theme ? !flags.has("--list") : !force);
  if (!valid) throw Error(USAGE);
  return { action, names, flags, force, theme };
}

/** @param {string} root @param {string[]} args @param {(name:string)=>Item} lookup
 * @param {import("./theme.mjs").Library} library */
export function install(root, args, lookup, library) {
  const { action, names, flags, force, theme: requested } = parse(args);
  const init = action === "init";
  const configPath = within(root, "components.json");
  const existing = existsSync(configPath);
  if (action === "theme" && !requested)
    return { list: listThemes(root, existing, lookup, library) };
  const manifest = json(within(root, "package.json"));
  const deps = { ...manifest.dependencies, ...manifest.devDependencies };
  if (!existing && !init) throw Error("Run kharbasha init first.");
  /** @type {Config} */
  const config = existing
    ? json(configPath)
    : defaultConfig(root, deps, flags.has("--rtl"));
  if (!existing && flags.has("--no-css-variables"))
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
  const switching = action === "theme";
  const items = resolveItems(
    switching ? ["base"] : ["base", ...names],
    lookup,
  );
  const defaults = baseColors(items[0]);
  const tokensPath = within(root, relocate(config, "styles/tokens.css"));
  const installed = existsSync(tokensPath) ? read(tokensPath) : null;
  const chosen = requested
    ? loadTheme(requested, root, library)
    : config.theme === undefined
      ? null
      : resolveTheme(config.theme, library, "The theme in components.json");
  const changed =
    chosen && JSON.stringify(chosen.record) !== JSON.stringify(config.theme);
  if (requested && !config.cssVariables && (switching || (installed && changed)))
    throw Error(
      "This project uses cssVariables: false, so its theme colors were written into each copied file and cannot be switched. " +
        "Run init --theme with --no-css-variables in a clean project, or use CSS variables to switch themes later.",
    );
  if (chosen && changed) config.theme = chosen.record;
  const tokens = chosen
    ? { ...defaults, dark: chosen.dark }
    : installed && !config.cssVariables
      ? inlinedColors(installed, defaults)
      : defaults;
  const depsNeeded = switching
    ? []
    : [...new Set(items.flatMap((i) => i.dependencies))].filter(
        (pkg) => !deps[pkg.slice(0, pkg.lastIndexOf("@"))],
      );
  /** @type {Map<string,string>} */
  const writes = new Map();
  /** @type {string[]} */
  const kept = [];
  /** @type {string[]} */
  const updated = [];
  /** Managed files this run may replace. Everything else is created only. */
  const replace = new Set();
  if (existing && changed) replace.add(configPath);
  if (!existing || changed)
    writes.set(configPath, JSON.stringify(config, null, 2) + "\n");
  const defaultProvider = within(
    root,
    relocate(config, "providers/kharbasha.tsx"),
  );
  if (!switching && !existsSync(defaultProvider)) {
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
    for (const { path, content, released } of item.files) {
      if (switching && !path.endsWith(".css")) continue;
      const target = relocate(config, path);
      const dest = within(root, target);
      if (path.endsWith(".css"))
        styleImports.add('@import "./' + posix.basename(path) + '";');
      let value = content;
      if (path.endsWith(".css") && !config.cssVariables)
        value = staticColors(value, tokens);
      if (/\.tsx?$/.test(path)) {
        value = value.replace(
          relativeImport,
          (_, prefix, id, suffix) => {
            const ref = relocate(config, posix.join(posix.dirname(path), id));
            return prefix + relative(target, ref) + suffix;
          },
        );
      }
      if (existsSync(dest)) {
        const current = read(dest);
        if (switching || current === value) continue;
        const print = updatable(path) ? fingerprint(current) : null;
        // Same source with other line endings: nothing to do.
        if (print && print === fingerprint(value)) continue;
        // An untouched copy from an earlier release: newer components need this one.
        if (print && released?.includes(print)) {
          replace.add(dest);
          writes.set(dest, value);
          updated.push(target);
        } else kept.push(target);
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
  // Formatters may switch the quotes.
  const present = entry.replaceAll("'", '"');
  const missing = [...styleImports].filter((line) => !present.includes(line));
  let nextEntry = missing.length
    ? entry.replace(marker, [...missing, marker].join("\n"))
    : entry;
  if (chosen && config.cssVariables) {
    const target = relocate(config, "styles/theme.css");
    const dest = within(root, target);
    const current = existsSync(dest) ? read(dest) : null;
    if (requested || current === null) {
      const otp = within(root, relocate(config, "styles/input-otp.css"));
      const css = renderTheme(
        chosen,
        library,
        {
          tokens: installed ?? writes.get(tokensPath) ?? "",
          otp: existsSync(otp) ? read(otp) : null,
        },
        defaults,
      );
      if (current?.replaceAll("\r\n", "\n") !== css) {
        if (current !== null && !isGenerated(current) && !force)
          throw Error(
            target +
              " has local edits or was not generated by kharbasha. Move them to another file imported after it, or pass --force to replace it.",
          );
        replace.add(dest);
        writes.set(dest, css);
      }
    }
    nextEntry = orderThemeImport(nextEntry, marker);
  }
  if (nextEntry !== entry || !existsSync(sheet)) {
    replace.add(sheet);
    writes.set(sheet, nextEntry);
  }
  if (!flags.has("--no-install")) installDependencies(root, depsNeeded);
  for (const [dest, value] of writes) {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, value, { flag: replace.has(dest) ? "w" : "wx" });
  }
  return {
    config,
    kept,
    updated,
    depsNeeded,
    style,
    files: writes.size,
    theme: requested ? chosen?.name : undefined,
  };
}
