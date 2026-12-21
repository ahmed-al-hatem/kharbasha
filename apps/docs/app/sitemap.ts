import { pages, origin } from "./catalog";
export default function sitemap() {
  return ["/", ...pages.map(([href]) => href)].map((path) => ({
    url: new URL(path, origin).toString(),
  }));
}
