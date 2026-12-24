#!/usr/bin/env node
import { argv, cwd } from "node:process";
import process from "node:process";
import { existsSync, readFileSync } from "node:fs";
import { install } from "./install.mjs";

/** Prefer the copy bundled in the package and fall back to the monorepo source.
 * @param {string} bundled @param {string} source */
function locate(bundled, source) {
  const url = new URL(bundled, import.meta.url);
  return existsSync(url) ? url : new URL(source, import.meta.url);
}

/** @param {NonNullable<ReturnType<typeof install>["list"]>} list */
function printThemes({ themes, custom, initialized }) {
  console.log("Kharbasha · dark themes");
  for (const { name, label, current } of themes)
    console.log((current ? "* " : "  ") + name.padEnd(12) + label);
  if (custom) console.log("* " + custom.padEnd(12) + "Custom");
  console.log(
    custom || themes.some((theme) => theme.current)
      ? "* marks the current theme."
      : initialized
        ? "No theme applied. Dark colors come from your tokens.css."
        : "Run kharbasha init --theme <name> to start with one.",
  );
}

try {
  const dir = locate("./dist/registry/", "../../registry/");
  /** @type {import("./theme.mjs").Library} */
  const library = await import(
    locate("./dist/themes/themes.mjs", "../tokens/themes.mjs").href
  );
  const result = install(
    cwd(),
    argv.slice(2),
    (name) => {
      const file = new URL(name + ".json", dir);
      if (!existsSync(file))
        throw Error(
          "Unknown registry item: " +
            name +
            ". Check the name and build the registry first.",
        );
      return JSON.parse(readFileSync(file, "utf8"));
    },
    library,
  );
  if (result.list) printThemes(result.list);
  else if (argv[2] === "theme")
    console.log(
      "Kharbasha · theme " +
        result.theme +
        " is applied. Wrote " +
        result.files +
        " files.",
    );
  else {
    console.log(
      "Kharbasha · wrote " +
        result.files +
        " files. Import " +
        result.style +
        " and " +
        result.config.aliases.styles +
        "/fonts once at the app root.",
    );
    if (result.theme) console.log("Dark theme: " + result.theme);
    if (result.updated.length)
      console.log(
        "Updated unchanged files from an earlier version:",
        result.updated.join(", "),
      );
    if (result.kept.length) {
      console.log("Kept local edits:", result.kept.join(", "));
      console.log(
        "If a new component needs the current version of a kept file, move your edits elsewhere, delete the file and run the command again.",
      );
    }
    if (argv.includes("--no-install") && result.depsNeeded.length)
      console.log("Install manually:", result.depsNeeded.join(" "));
    console.log(
      "Root direction: " +
        (result.config.rtl ? "rtl" : "ltr") +
        ". Pass that direction to DirectionProvider and set document dir.",
    );
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
