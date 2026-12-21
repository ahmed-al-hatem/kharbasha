#!/usr/bin/env node
import { argv, cwd } from "node:process";
import process from "node:process";
import { existsSync, readFileSync } from "node:fs";
import { install } from "./install.mjs";
try {
  const bundled = new URL("./dist/registry/", import.meta.url);
  const dir = existsSync(bundled)
    ? bundled
    : new URL("../../registry/", import.meta.url);
  const result = install(cwd(), argv.slice(2), (name) => {
    const file = new URL(name + ".json", dir);
    if (!existsSync(file))
      throw Error(
        "Unknown registry item: " +
          name +
          ". Check the name and build the registry first.",
      );
    return JSON.parse(readFileSync(file, "utf8"));
  });
  console.log(
    "Kharbasha · wrote " +
      result.files +
      " files. Import " +
      result.style +
      " and " +
      result.config.aliases.styles +
      "/fonts once at the app root.",
  );
  if (result.kept.length)
    console.log("Kept local edits:", result.kept.join(", "));
  if (argv.includes("--no-install") && result.depsNeeded.length)
    console.log("Install manually:", result.depsNeeded.join(" "));
  console.log(
    "Root direction: " +
      (result.config.rtl ? "rtl" : "ltr") +
      ". Pass that direction to DirectionProvider and set document dir.",
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
