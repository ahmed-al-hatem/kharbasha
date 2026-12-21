import { slugs } from "../catalog";
import { read } from "../read";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    "# Kharbasha\n\n" +
      slugs
        .map((s) => {
          const { raw, source } = read(s);
          return raw + "\n\n## Example\n\n```tsx\n" + source + "\n```";
        })
        .join("\n\n---\n\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
