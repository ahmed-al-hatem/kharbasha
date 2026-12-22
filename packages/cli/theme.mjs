import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { basename, resolve } from "node:path";

/** @typedef {typeof import('../tokens/themes.mjs')} Library */
/** @typedef {import('../tokens/themes.mjs').Seeds} Seeds */
/** @typedef {{name:string, seeds:Seeds}} CustomTheme */
/** @typedef {string | CustomTheme} ThemeRecord A preset name, or a custom theme with its seeds. */
/** @typedef {{light:Record<string,string>, dark:Record<string,string>}} Colors */

const NAME = /^[a-z][a-z0-9-]*$/;
const MAX_FILE = 64 * 1024;

/** @param {unknown} error */
const reason = (error) => (error instanceof Error ? error.message : String(error));

/** Validate a preset name or a {name, seeds} object and build its dark colors.
 * @param {unknown} record @param {Library} library @param {string} source */
export function resolveTheme(record, library, source) {
  if (typeof record === "string") {
    const preset = library.themes.find((t) => t.name === record);
    if (!preset)
      throw Error(
        "Unknown theme: " +
          record +
          ". Choose " +
          library.themes.map((t) => t.name).join(", ") +
          ", or pass a JSON file such as ./theme.json.",
      );
    return { name: preset.name, record, dark: preset.dark };
  }
  /** @param {unknown} value */
  const isObject = (value) =>
    typeof value === "object" && value !== null && !Array.isArray(value);
  if (!isObject(record))
    throw Error(source + ' must be an object with "name" and "seeds".');
  const { name, seeds } = /** @type {CustomTheme} */ (record);
  if (typeof name !== "string" || !NAME.test(name))
    throw Error(
      source +
        ' needs a "name" of lowercase letters, digits and hyphens that starts with a letter.',
    );
  if (!isObject(seeds))
    throw Error(source + ' needs a "seeds" object of #rrggbb colors.');
  try {
    return { name, record: { name, seeds }, dark: library.createDark(seeds) };
  } catch (error) {
    throw Error(source + ": " + reason(error), { cause: error });
  }
}

/** Anything that is not a plain name is a path, so presets never read the disk.
 * @param {string} value @param {string} root @param {Library} library */
export function loadTheme(value, root, library) {
  if (NAME.test(value)) return resolveTheme(value, library, value);
  if (!/[./\\]/.test(value)) throw Error("Invalid theme name: " + value);
  const path = resolve(root, value);
  const stat = statSync(path, { throwIfNoEntry: false });
  if (!stat) throw Error("Theme file not found: " + value);
  if (!stat.isFile()) throw Error("Theme path is not a file: " + value);
  if (stat.size > MAX_FILE) throw Error("Theme file is too large: " + value);
  let data;
  try {
    data = JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
  } catch (error) {
    throw Error("Cannot read " + basename(path) + " as JSON: " + reason(error), {
      cause: error,
    });
  }
  return resolveTheme(data, library, value);
}

/** Blank comments out without moving any offset. @param {string} css */
function code(css) {
  let out = "";
  let at = 0;
  // A lazy regex rescans the rest of the file for every unclosed comment.
  for (;;) {
    const open = css.indexOf("/*", at);
    const close = open < 0 ? -1 : css.indexOf("*/", open + 2);
    if (close < 0) return out + css.slice(at);
    out += css.slice(at, open) + css.slice(open, close + 2).replace(/[^\n]/g, " ");
    at = close + 2;
  }
}

/** Colors newer than the project's own tokens.css, which is never edited.
 * @param {string} tokensCss @param {Colors} colors */
function missingTokens(tokensCss, { light }) {
  const declared = new Set();
  const mapped = new Set();
  for (const [, prelude, body] of code(tokensCss).matchAll(
    // The lookbehind starts each match at a brace, which keeps this linear.
    /(?<![^{}])([^{}]*)\{([^{}]*)\}/g,
  )) {
    const selector = prelude.split(";").at(-1) ?? "";
    const names = [...body.matchAll(/(?:^|[;\s])--([\w-]+)\s*:/g)].map((m) => m[1]);
    if (selector.includes("@theme"))
      names.forEach((name) => mapped.add(name.replace(/^color-/, "")));
    else if (selector.split(",").some((part) => !part.includes("dark")))
      names.forEach((name) => declared.add(name));
  }
  const keys = Object.keys(light);
  return {
    light: keys.filter((key) => !declared.has(key)),
    mapped: keys.filter((key) => !mapped.has(key)),
  };
}

/** @param {string} text */
const digest = (text) =>
  createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex");

// The input-otp.css copied by 0.1.0 leaves light text on the marker cells, which
// are bright in every theme. This is the rule that newer copies ship.
const OTP_SELECTOR =
  ".kh-otp-marker:not(:has(> input:is(:read-only, :disabled))) > input";

/** @param {{name:string, dark:Record<string,string>}} theme @param {Library} library
 * @param {{tokens:string, otp:string|null}} installed The project's own stylesheets.
 * @param {Colors} colors */
export function renderTheme({ name, dark }, library, installed, colors) {
  const { tokens: tokensCss, otp } = installed;
  const missing = missingTokens(tokensCss, colors);
  /** @param {string} selector @param {string[]} lines */
  const block = (selector, lines) =>
    lines.length ? [selector + " {", ...lines, "}", "", ""].join("\n") : "";
  // Light comes first: :root and .dark match the same element with equal weight.
  const body =
    "/* Theme: " +
    name +
    ". Change it with `kharbasha theme`. Put your own overrides in another file. */\n" +
    block(
      ":root",
      missing.light.map((key) => "  --" + key + ": " + colors.light[key] + ";"),
    ) +
    block(
      "@theme inline",
      missing.mapped.map((key) => "  --color-" + key + ": var(--" + key + ");"),
    ) +
    library.themeCss(dark) +
    (otp === null || otp.includes(".kh-otp-marker:not(")
      ? ""
      : [
          "",
          "@layer components {",
          "  " + OTP_SELECTOR + " {",
          "    color: var(--accent-foreground);",
          "  }",
          "}",
          "",
        ].join("\n"));
  return "/* Generated by kharbasha. sha256:" + digest(body) + " */\n" + body;
}

/** True when the file is exactly what a previous run wrote. @param {string} css */
export function isGenerated(css) {
  const [, hash, body] =
    /^\/\* Generated by kharbasha\. sha256:([\da-f]{64}) \*\/\r?\n([\s\S]*)$/.exec(
      css,
    ) ?? [];
  return hash !== undefined && digest(body) === hash;
}

/** Keep one theme import after the last tokens import. Every other byte stays.
 * @param {string} css @param {string} marker */
export function orderThemeImport(css, marker) {
  /** @param {string} text @param {string} name */
  const imports = (text, name) => [
    ...code(text).matchAll(
      new RegExp(
        "@import\\s+(?:url\\(\\s*)?(['\"]?)\\./" + name + "\\.css\\1[^;]*;",
        "g",
      ),
    ),
  ];
  const line = '@import "./theme.css";';
  const themes = imports(css, "theme");
  const last = imports(css, "tokens").at(-1);
  if (themes.length === 1 && (!last || themes[0].index > last.index)) return css;
  let next = css;
  for (const { index, 0: text } of themes.reverse()) {
    const rest = next.slice(index + text.length).replace(/^[ \t]*\r?\n/, "");
    next = next.slice(0, index) + rest;
  }
  const tokens = imports(next, "tokens").at(-1);
  if (!tokens) return next.replace(marker, () => line + "\n" + marker);
  const end = tokens.index + tokens[0].length;
  return next.slice(0, end) + "\n" + line + next.slice(end);
}

/** Read the colors a static install inlined, so later copies match them.
 * @param {string} tokensCss @param {Colors} colors @returns {Colors} */
export function inlinedColors(tokensCss, colors) {
  const light = { ...colors.light };
  const dark = { ...colors.dark };
  for (const [, key, day, night] of code(tokensCss).matchAll(
    // The lookbehind tries each name once, which keeps this linear.
    /(?<![\w-])--color-([\w-]+):\s*(?:var\(--[\w-]+,\s*)?light-dark\((#[\da-f]+),\s*(#[\da-f]+)\)/gi,
  ))
    if (key in light) {
      light[key] = day;
      dark[key] = night;
    }
  return { light, dark };
}
