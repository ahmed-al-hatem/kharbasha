// @vitest-environment node
import { renderToString } from "react-dom/server"
import { expect, it } from "vitest"
import { DirectionProvider, ThemeProvider, ThemeScript, useDirection, useTheme } from "./index"

it("renders without browser globals and leaves the first resolved theme to the browser", () => {
  function Probe() {
    const { theme, resolvedTheme } = useTheme()
    return <span>{[useDirection(), theme, resolvedTheme ?? "pending"].join("/")}</span>
  }
  const html = renderToString(
    <html dir="rtl">
      <head><ThemeScript nonce="nonce" /></head>
      <body><ThemeProvider><DirectionProvider dir="rtl"><Probe /></DirectionProvider></ThemeProvider></body>
    </html>
  )
  expect(html).toContain("rtl/system/pending")
  expect(html.indexOf("<script")).toBeLessThan(html.indexOf("<body"))
})
