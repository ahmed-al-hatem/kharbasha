"use client"

import { Direction as RadixDirection } from "radix-ui"
import { useLayoutEffect } from "react"
import type { ReactNode } from "react"

export type Direction = "ltr" | "rtl"
export type DirectionProviderProps = { children: ReactNode; dir: Direction }

/** Mount once at the app root. Document direction covers portals as well. */
export function DirectionProvider({ children, dir }: DirectionProviderProps) {
  useLayoutEffect(() => {
    const root = document.documentElement
    const previous = root.getAttribute("dir")
    root.dir = dir
    return () => {
      if (previous === null) root.removeAttribute("dir")
      else root.dir = previous
    }
  }, [dir])

  return <RadixDirection.Provider dir={dir}>{children}</RadixDirection.Provider>
}

export function useDirection(dir?: Direction) {
  return RadixDirection.useDirection(dir)
}
