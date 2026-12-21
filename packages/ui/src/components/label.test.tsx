import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Label } from "./label"
import { Input } from "./input"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("names its control, focuses it on click and hides the required marker from AT", async () => {
  const user = userEvent.setup()
  const { container } = render(<main dir="rtl">
    <Label htmlFor="title" required>العنوان</Label>
    <Input id="title" required />
  </main>)
  const field = screen.getByRole("textbox", { name: "العنوان" })
  await user.click(screen.getByText("العنوان"))
  expect(field).toHaveFocus()
  expect(container.querySelector("[aria-hidden='true']")).toHaveTextContent("*")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("marks disabled state and forwards sizes and native props", () => {
  render(<Label size="lg" disabled data-testid="l" className="extra" htmlFor="x">Off</Label>)
  const label = screen.getByTestId("l")
  expect(label).toHaveAttribute("data-disabled", "")
  expect(label).toHaveAttribute("for", "x")
  expect(label.className).toMatch(/text-lg/)
  expect(label.className).toMatch(/extra/)
})
