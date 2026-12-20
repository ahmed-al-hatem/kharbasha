"use client"

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { DARK_QUERY, parseTheme, THEME_KEY } from "./theme"
import type { ResolvedTheme, Theme } from "./theme"

type ThemeContextValue = {
  theme: Theme
  resolvedTheme: ResolvedTheme | null
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readTheme(): Theme {
  try {
    return parseTheme(window.localStorage.getItem(THEME_KEY))
  } catch {
    return "system"
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setChoice] = useState<Theme>("system")
  const [system, setSystem] = useState<ResolvedTheme | null>(null)
  const resolvedTheme = theme === "system" ? system : theme

  useLayoutEffect(() => {
    const media = window.matchMedia?.(DARK_QUERY)
    const syncSystem = () => setSystem(media?.matches ? "dark" : "light")
    const syncStorage = (event: StorageEvent) => {
      if (event.key === THEME_KEY || event.key === null) setChoice(readTheme())
    }
    setChoice(readTheme())
    syncSystem()
    media?.addEventListener("change", syncSystem)
    window.addEventListener("storage", syncStorage)
    return () => {
      media?.removeEventListener("change", syncSystem)
      window.removeEventListener("storage", syncStorage)
    }
  }, [])

  useLayoutEffect(() => {
    if (!resolvedTheme) return
    const root = document.documentElement
    root.classList.toggle("dark", resolvedTheme === "dark")
    root.style.colorScheme = resolvedTheme
  }, [resolvedTheme])

  const setTheme = useCallback((value: Theme) => {
    setChoice(value)
    try {
      window.localStorage.setItem(THEME_KEY, value)
    } catch {
      // An explicit choice still works in memory when storage is blocked.
    }
  }, [])

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme requires a ThemeProvider")
  return context
}
