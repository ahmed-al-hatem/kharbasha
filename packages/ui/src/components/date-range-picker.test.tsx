import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { DateRangePicker } from "./date-range-picker"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }
const presets = [
  { label: "Last 7 days", range: { from: "2026-12-18", to: "2026-12-24" } },
  { label: "This month", range: { from: "2026-12-01", to: "2026-12-31" } },
]

it("picks a range in a draft and only keeps it on Apply", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><form>
    <DateRangePicker aria-label="Stay" name="stay" today="2026-12-24" defaultValue={{ from: "2026-12-10", to: "2026-12-12" }} onValueChange={change} />
  </form></main>)
  await user.click(screen.getByRole("button", { name: "Stay" }))
  const panel = await screen.findByRole("dialog", { name: "Pick dates" })
  expect(screen.getAllByRole("grid")).toHaveLength(2)
  expect((await axe(panel, noCanvas)).violations).toEqual([])
  await user.click(screen.getByRole("button", { name: "Monday, December 14, 2026" }))
  await user.click(screen.getByRole("button", { name: "Saturday, January 2, 2027" }))
  expect(change).not.toHaveBeenCalled()
  await user.click(screen.getByRole("button", { name: "Apply" }))
  expect(change).toHaveBeenCalledWith({ from: "2026-12-14", to: "2027-01-02" })
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  const data = new FormData(container.querySelector("form")!)
  expect(data.get("stayFrom")).toBe("2026-12-14")
  expect(data.get("stayTo")).toBe("2027-01-02")
})

it("fills the draft from a preset and drops it when closed without Apply", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(<DateRangePicker aria-label="Report" today="2026-12-24" presets={presets} onValueChange={change} />)
  await user.click(screen.getByRole("button", { name: "Report" }))
  const preset = await screen.findByRole("button", { name: "Last 7 days" })
  await user.click(preset)
  expect(preset).toHaveAttribute("aria-pressed", "true")
  expect(screen.getByRole("button", { name: "Friday, December 18, 2026" })).toHaveAttribute("data-range-start")
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(change).not.toHaveBeenCalled()
  await user.click(screen.getByRole("button", { name: "Report" }))
  await user.click(await screen.findByRole("button", { name: "This month" }))
  await user.click(screen.getByRole("button", { name: "Apply" }))
  expect(change).toHaveBeenCalledWith({ from: "2026-12-01", to: "2026-12-31" })
})
