import "@kharbasha/ui/fonts";
import "./theme.css";
import { ThemeScript } from "@kharbasha/ui/providers";
import { Shell } from "./shell";
import { origin } from "./catalog";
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
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
