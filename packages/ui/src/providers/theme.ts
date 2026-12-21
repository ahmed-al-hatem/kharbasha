export const THEME_KEY = "kharbasha-theme"
export const DARK_QUERY = "(prefers-color-scheme: dark)"
export type ResolvedTheme = "light" | "dark"
export type Theme = ResolvedTheme | "system"

export function parseTheme(value: string | null): Theme {
  return value === "dark" || value === "light" ? value : "system"
}
