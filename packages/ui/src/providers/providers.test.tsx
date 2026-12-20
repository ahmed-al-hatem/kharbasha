// @vitest-environment jsdom
import { act, cleanup, render, renderHook } from "@testing-library/react"
import { renderToStaticMarkup, renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import { DirectionProvider, ThemeProvider, ThemeScript, useDirection, useTheme } from "./index"
import { THEME_KEY } from "./theme"

function mockSystem(initial: boolean) {
  const media = Object.assign(new EventTarget(), { matches: initial })
  vi.stubGlobal("matchMedia", () => media)
  return (dark: boolean) => {
    media.matches = dark
    act(() => { media.dispatchEvent(new Event("change")) })
  }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  window.localStorage.clear()
  document.documentElement.classList.remove("dark")
  document.documentElement.style.removeProperty("color-scheme")
})

it.each([
  ["dark", false, "dark"],
  ["light", true, "light"],
  ["system", true, "dark"],
  ["invalid", false, "light"],
] as const)("applies %s before hydration and retains it when mounted", (stored, dark, expected) => {
  mockSystem(dark)
  window.localStorage.setItem(THEME_KEY, stored)
  const head = document.createElement("template")
  head.innerHTML = renderToStaticMarkup(<ThemeScript nonce="example" />)
  const script = head.content.querySelector("script")
  expect(script?.nonce).toBe("example")
  window.eval(script?.textContent ?? "")
  expect(document.documentElement.classList.contains("dark")).toBe(expected === "dark")
  expect(document.documentElement.style.colorScheme).toBe(expected)
  const { result } = renderHook(useTheme, { wrapper: ThemeProvider })
  expect(result.current.resolvedTheme).toBe(expected)
})

it("follows system changes, persists explicit overrides, and tracks other tabs", () => {
  const setSystem = mockSystem(false)
  const { result } = renderHook(useTheme, { wrapper: ThemeProvider })
  setSystem(true)
  expect(result.current.resolvedTheme).toBe("dark")
  act(() => result.current.setTheme("light"))
  expect(window.localStorage.getItem(THEME_KEY)).toBe("light")
  setSystem(false)
  setSystem(true)
  expect(document.documentElement.classList.contains("dark")).toBe(false)
  window.localStorage.removeItem(THEME_KEY)
  act(() => { window.dispatchEvent(new StorageEvent("storage", { key: THEME_KEY })) })
  expect(result.current.theme).toBe("system")
  expect(result.current.resolvedTheme).toBe("dark")
})

it("can switch when storage is blocked", () => {
  mockSystem(false)
  vi.spyOn(window, "localStorage", "get").mockImplementation(() => { throw new Error("blocked") })
  const { result } = renderHook(useTheme, { wrapper: ThemeProvider })
  act(() => result.current.setTheme("dark"))
  expect(result.current.resolvedTheme).toBe("dark")
})

it("keeps Radix and the document in sync and restores the original direction", () => {
  const original = document.documentElement.dir
  function ReadDirection() {
    return <span>{useDirection()}</span>
  }
  const ui = (dir: "rtl" | "ltr") => <DirectionProvider dir={dir}><ReadDirection /></DirectionProvider>
  expect(renderToString(ui("rtl"))).toContain(">rtl<")
  const view = render(ui("rtl"))
  expect(document.documentElement.dir).toBe("rtl")
  view.rerender(ui("ltr"))
  expect(view.container.textContent).toBe("ltr")
  expect(document.documentElement.dir).toBe("ltr")
  view.unmount()
  expect(document.documentElement.dir).toBe(original)
})
