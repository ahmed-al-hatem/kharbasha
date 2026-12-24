import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { DatePicker } from "./date-picker"
import { Field } from "./field"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("opens a calendar, picks a date and submits it through a hidden input", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><form>
    <Field>
      <Field.Label>Due date</Field.Label>
      <DatePicker name="due" today="2026-12-24" onValueChange={change} />
    </Field>
  </form></main>)
  const trigger = screen.getByRole("button", { name: "Due date" })
  expect(trigger).toHaveTextContent("Pick a date")
  expect((await axe(container, noCanvas)).violations).toEqual([])
  await user.click(trigger)
  const panel = await screen.findByRole("dialog", { name: "Pick a date" })
  expect((await axe(panel, noCanvas)).violations).toEqual([])
  await user.click(screen.getByRole("button", { name: "Wednesday, December 30, 2026" }))
  expect(change).toHaveBeenCalledWith("2026-12-30")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(trigger).toHaveTextContent("Wednesday, December 30, 2026")
  expect(new FormData(container.querySelector("form")!).get("due")).toBe("2026-12-30")
})

it("jumps to today and clears", async () => {
  const user = userEvent.setup()
  const { container } = render(<form><DatePicker aria-label="Start" name="start" today="2026-12-24" defaultValue="2026-12-01" /></form>)
  await user.click(screen.getByRole("button", { name: "Start" }))
  await user.click(await screen.findByRole("button", { name: "Today" }))
  expect(new FormData(container.querySelector("form")!).get("start")).toBe("2026-12-24")
  await user.click(screen.getByRole("button", { name: "Start" }))
  await user.click(await screen.findByRole("button", { name: "Clear" }))
  expect(new FormData(container.querySelector("form")!).get("start")).toBe("")
})
