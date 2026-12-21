import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Spinner } from "./spinner"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("announces a localized status name and can take a custom label", async () => {
  const { container } = render(<main>
    <Spinner />
    <LocaleProvider locale="ar-SY"><Spinner size="lg" /></LocaleProvider>
    <Spinner label="Uploading page" size="sm" tone="muted" />
  </main>)
  const statuses = screen.getAllByRole("status")
  expect(statuses.map((s) => s.getAttribute("aria-label"))).toEqual(["Loading", "جارٍ التحميل", "Uploading page"])
  expect(statuses[1]).toHaveAttribute("data-size", "lg")
  expect(statuses[2].className).toMatch(/text-muted-foreground/)
  expect(container.querySelectorAll("[tabindex]")).toHaveLength(0)
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("hides decorative spinners and forwards native props", () => {
  render(<Spinner decorative data-testid="s" className="extra" />)
  const spinner = screen.getByTestId("s")
  expect(spinner).toHaveAttribute("aria-hidden", "true")
  expect(spinner).not.toHaveAttribute("role")
  expect(spinner).toHaveClass("extra")
  expect(screen.queryByRole("status")).toBeNull()
})
