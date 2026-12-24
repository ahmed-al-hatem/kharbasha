import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Calendar } from "./calendar"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("shows a month grid, marks today and picks a day", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><Calendar today="2026-12-24" defaultMonth="2026-12-01" onValueChange={change} /></main>)
  const grid = screen.getByRole("grid", { name: "December 2026" })
  expect(within(grid).getAllByRole("columnheader")).toHaveLength(7)
  expect(within(grid).getAllByRole("columnheader")[0]).toHaveAccessibleName("Sunday")
  const today = screen.getByRole("button", { name: "Thursday, December 24, 2026" })
  expect(today).toHaveAttribute("aria-current", "date")
  expect(today).toHaveAttribute("tabindex", "0")
  expect((await axe(container, noCanvas)).violations).toEqual([])
  await user.click(screen.getByRole("button", { name: "Monday, December 28, 2026" }))
  expect(change).toHaveBeenCalledWith("2026-12-28")
  expect(screen.getByRole("button", { name: "Monday, December 28, 2026" })).toHaveAttribute("data-selected")
  expect(screen.getByRole("button", { name: "Monday, December 28, 2026" }).parentElement).toHaveAttribute("aria-selected", "true")
})

it("reads Arabic month names, starts the week on Saturday and swaps arrows in RTL", async () => {
  const user = userEvent.setup()
  render(<LocaleProvider locale="ar-SY"><main dir="rtl"><Calendar dir="rtl" today="2026-12-24" defaultValue="2026-12-24" /></main></LocaleProvider>)
  const grid = screen.getByRole("grid", { name: "كانون الأول 2026" })
  expect(within(grid).getAllByRole("columnheader")[0]).toHaveAccessibleName("السبت")
  const start = screen.getByRole("button", { name: /24 كانون الأول 2026/ })
  expect(start).toHaveTextContent("24")
  start.focus()
  await user.keyboard("{ArrowLeft}")
  expect(screen.getByRole("button", { name: /25 كانون الأول 2026/ })).toHaveFocus()
  await user.keyboard("{ArrowRight}{ArrowRight}")
  expect(screen.getByRole("button", { name: /23 كانون الأول 2026/ })).toHaveFocus()
  await user.keyboard("{PageDown}")
  expect(screen.getByRole("grid", { name: "كانون الثاني 2027" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /23 كانون الثاني 2027/ })).toHaveFocus()
})

it("shows Arabic-Indic digits when asked", () => {
  render(<LocaleProvider locale="ar-SY"><Calendar dir="rtl" today="2026-12-24" defaultMonth="2026-12-01" digits="arab" /></LocaleProvider>)
  expect(screen.getByRole("grid", { name: "كانون الأول ٢٠٢٦" })).toBeInTheDocument()
})

it("selects a range and blocks days outside min and max", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(<Calendar mode="range" today="2026-12-24" defaultMonth="2026-12-01" min="2026-12-05" max="2026-12-20" onValueChange={change} />)
  expect(screen.getByRole("button", { name: "Thursday, December 24, 2026" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "Next month" })).toBeDisabled()
  await user.click(screen.getByRole("button", { name: "Saturday, December 12, 2026" }))
  await user.click(screen.getByRole("button", { name: "Monday, December 7, 2026" }))
  expect(change).toHaveBeenLastCalledWith({ from: "2026-12-07", to: "2026-12-12" })
  expect(screen.getByRole("button", { name: "Monday, December 7, 2026" })).toHaveAttribute("data-range-start")
  expect(screen.getByRole("button", { name: "Wednesday, December 9, 2026" })).toHaveAttribute("data-range-middle")
  expect(screen.getByRole("button", { name: "Saturday, December 12, 2026" })).toHaveAttribute("data-range-end")
})
