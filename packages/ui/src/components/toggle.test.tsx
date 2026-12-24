import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Bold } from "lucide-react"
import { Toggle } from "./toggle"
import { Icon } from "./icon"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("switches aria-pressed with mouse and keyboard", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><Toggle aria-label="Bold" onPressedChange={change}><Icon icon={Bold} /></Toggle></main>)
  const button = screen.getByRole("button", { name: "Bold" })
  expect(button).toHaveAttribute("aria-pressed", "false")
  await user.click(button)
  expect(button).toHaveAttribute("aria-pressed", "true")
  expect(button).toHaveAttribute("data-state", "on")
  await user.keyboard(" ")
  expect(change).toHaveBeenLastCalledWith(false)
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("forwards variant, size and disabled state", async () => {
  const user = userEvent.setup()
  render(<Toggle variant="outline" size="sm" disabled className="extra">Pin</Toggle>)
  const button = screen.getByRole("button", { name: "Pin" })
  expect(button).toHaveAttribute("data-variant", "outline")
  expect(button.className).toMatch(/text-sm/)
  expect(button.className).toMatch(/extra/)
  await user.click(button)
  expect(button).toHaveAttribute("aria-pressed", "false")
})
