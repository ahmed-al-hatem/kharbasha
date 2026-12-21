import { readFileSync } from "node:fs";
import { pages } from "../catalog";
import { read } from "../read";
export const dynamic = "force-static";
export function GET() {
  return Response.json(
    Object.fromEntries(
      pages.map(([path]) => {
        const content = path.startsWith("/components/")
          ? read(path.slice("/components/".length)).raw
          : readFileSync("app" + path + "/content.mdx", "utf8");
        return [path, content.toLowerCase().replace(/\s+/g, " ")];
      }),
    ),
  );
}
