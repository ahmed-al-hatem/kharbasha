# Kharbasha root providers

Render the script once in the document head, ahead of visible content. It reads the stored choice synchronously, falls back to the system preference and sets the root class and native color scheme before hydration. The server renders stable content while the resolved preference is unknown.

## Next.js App Router

Use the following in a root layout. Choose the initial direction and language on the server. For a strict CSP, pass the nonce from your trusted request middleware and include the same nonce in the response policy. Omit the nonce and headers lookup for a static layout that allows the script by hash.

```tsx
import { headers } from "next/headers"
import type { ReactNode } from "react"
import { DirectionProvider, ThemeProvider, ThemeScript } from "@kharbasha/ui/providers"
import "@kharbasha/ui/styles.css"

export default async function Layout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head><ThemeScript nonce={nonce} /></head>
      <body>
        <ThemeProvider>
          <DirectionProvider dir="rtl">{children}</DirectionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

Keep hydration suppression on the root element only. A client-side direction toggle can control the provider's `dir` prop and update the document and Radix primitives together. Direction and language are independent.

Client components can call `useDirection()` or `useTheme()`. The latter exposes `theme`, `resolvedTheme` and `setTheme("light" | "dark" | "system")`. Treat `resolvedTheme === null` as the hydration boundary. Use CSS for first-paint colors. Choices persist in `kharbasha-theme` and sync across tabs when local storage is available.
