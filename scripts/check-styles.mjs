import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const root = "packages/ui/src";
const rules = [
  [/#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/i, "literal color"],
  [/\d(?:px|rem|em)\b/i, "literal measurement"],
  [
    /(?:^|[\s"':])(?:-?(?:ml|mr|pl|pr|left|right)-|text-(?:left|right)\b)|(?:margin|padding|border)-(?:left|right)|(?:^|[;\s])(?:left|right)\s*:/,
    "physical direction",
  ],
  [/[\w-]+-\[[^\]]+\]/, "arbitrary utility value"],
];
for (const dir of ["components", "styles", "lib"]) {
  for (const file of readdirSync(join(root, dir), { recursive: true })) {
    if (!/\.(tsx?|css)$/.test(file) || file.includes(".test.")) continue;
    const path = join(root, dir, file);
    readFileSync(path, "utf8")
      .split("\n")
      .forEach((line, index) => {
        for (const [re, issue] of rules)
          if (re.test(line)) {
            console.error(path + ":" + (index + 1), issue, line.trim());
            process.exitCode = 1;
          }
      });
  }
}
// Every component stylesheet must be imported by the entry stylesheet.
const entry = readFileSync(join(root, "styles/tokens.css"), "utf8");
for (const file of readdirSync(join(root, "styles")))
  if (file.endsWith(".css") && file !== "tokens.css" && !entry.includes('"./' + file + '"')) {
    console.error(join(root, "styles", file), "not imported by styles/tokens.css");
    process.exitCode = 1;
  }
