import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Popover } from "./popover"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("opens from its trigger, moves focus inside and returns it on Escape", async () => {
  const user = userEvent.setup()
  const { baseElement } = render(<main>
    <Popover>
      <Popover.Trigger>Dimensions</Popover.Trigger>
      <Popover.Content aria-label="Dimensions" arrow>
        <label>Width <input defaultValue="320" /></label>
        <Popover.Close />
      </Popover.Content>
    </Popover>
  </main>)
  const trigger = screen.getByRole("button", { name: "Dimensions" })
  await user.click(trigger)
  const panel = await screen.findByRole("dialog", { name: "Dimensions" })
  expect(panel).toHaveAttribute("data-variant", "paper")
  expect(panel.querySelector(".kh-popover-arrow")).not.toBeNull()
  await waitFor(() => expect(panel).toContainElement(document.activeElement as HTMLElement))
  expect((await axe(baseElement, noCanvas)).violations).toEqual([])
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(trigger).toHaveFocus()
})

it("closes from a translated close button", async () => {
  const user = userEvent.setup()
  render(<LocaleProvider locale="ar"><main dir="rtl">
    <Popover defaultOpen>
      <Popover.Trigger>الأبعاد</Popover.Trigger>
      <Popover.Content variant="note" aria-label="الأبعاد"><p>نص</p><Popover.Close /></Popover.Content>
    </Popover>
  </main></LocaleProvider>)
  expect(screen.getByRole("dialog")).toHaveAttribute("data-variant", "note")
  await user.click(screen.getByRole("button", { name: "إغلاق" }))
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})
