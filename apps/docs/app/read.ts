import { readFileSync } from "node:fs";
import { join } from "node:path";
export function read(slug: string) {
  const file = (p: string) =>
    readFileSync(join(process.cwd(), "../..", p), "utf8");
  const raw = file("docs/" + slug + ".md");
  const source = file("examples/" + slug + ".tsx")
    .replaceAll("../packages/ui/src/components/", "@/components/ui/")
    .replaceAll("../packages/ui/src/lib/", "@/lib/");
  const table = raw.match(/^\|[^\n]*(?:\n\|[^\n]*)*/m)?.[0] || "";
  const note = raw
    .replace(/^#.*\n/, "")
    .replace(table, "")
    .replace(/```[^]*?```/g, "")
    .trim();
  const deps = [
    ...new Set([
      slug,
      ...Array.from(
        source.matchAll(/@\/components\/ui\/([\w-]+)/g),
        (m) => m[1],
      ),
    ]),
  ];
  return { raw, source, table, note, deps };
}
