import "@kharbasha/ui/fonts";
import "./fonts.css";
import "./theme.css";
import { ThemeScript } from "@kharbasha/ui/providers";
import { Shell } from "./shell";
import { origin } from "./catalog";
import { themeBootstrap } from "./themes/state";
import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Kharbasha · Hand-drawn React components",
    template: "%s · Kharbasha",
  },
  description:
    "Copy accessible React components into your project, with paper textures, Arabic typography and bidirectional layouts.",
};
// Fonts used above the fold. Preloading avoids a layout shift on swap.
const preloads = [
  "caveat-latin-700-normal.woff2",
  "shantell-sans-latin-wght-normal.woff2",
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        {preloads.map((file) => (
          <link
            key={file}
            rel="preload"
            href={"/fonts/" + file}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <ThemeScript />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
