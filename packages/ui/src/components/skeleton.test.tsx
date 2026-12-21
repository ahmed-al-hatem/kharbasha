import { render, screen } from "@testing-library/react"
import { createRef } from "react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Skeleton } from "./skeleton"
import { Spinner } from "./spinner"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("stays out of the accessibility tree inside a busy region that announces progress", async () => {
  const { container } = render(<section aria-label="Notes" aria-busy="true">
    <Spinner label="Loading notes" />
    <Skeleton shape="circle" />
    <Skeleton shape="text" />
    <Skeleton shape="block" />
  </section>)
  const shapes = container.querySelectorAll("[data-slot=skeleton]")
  expect(shapes).toHaveLength(3)
  shapes.forEach((s) => expect(s).toHaveAttribute("aria-hidden", "true"))
  expect(screen.getByRole("region", { name: "Notes" })).toHaveAttribute("aria-busy", "true")
  expect(screen.getByRole("status", { name: "Loading notes" })).toBeInTheDocument()
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("defaults to a text line and merges sizing overrides and refs", () => {
  const ref = createRef<HTMLSpanElement>()
  render(<Skeleton ref={ref} className="w-1/2" data-testid="s" />)
  const s = screen.getByTestId("s")
  expect(ref.current).toBe(s)
  expect(s).toHaveAttribute("data-shape", "text")
  expect(s).toHaveClass("w-1/2")
  expect(s).not.toHaveClass("w-full")
})
