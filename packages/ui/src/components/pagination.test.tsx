import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Pagination } from "./pagination"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("names the landmark, marks the current page and disables the first edge", async () => {
  const { container } = render(<main>
    <Pagination>
      <Pagination.Content>
        <Pagination.Item><Pagination.Previous href="?p=0" disabled /></Pagination.Item>
        <Pagination.Item><Pagination.Link href="?p=1" isActive>1</Pagination.Link></Pagination.Item>
        <Pagination.Item><Pagination.Link href="?p=2">2</Pagination.Link></Pagination.Item>
        <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
        <Pagination.Item><Pagination.Next href="?p=2" /></Pagination.Item>
      </Pagination.Content>
    </Pagination>
  </main>)
  expect(screen.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "1" })).toHaveAttribute("aria-current", "page")
  const previous = screen.getByText("Previous").closest("a")
  expect(previous).toHaveAttribute("aria-disabled", "true")
  expect(previous).not.toHaveAttribute("href")
  expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("href", "?p=2")
  expect(screen.getByText("More pages")).toBeInTheDocument()
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("translates labels and mirrors chevrons in Arabic", () => {
  render(<LocaleProvider locale="ar"><main dir="rtl">
    <Pagination><Pagination.Content>
      <Pagination.Item><Pagination.Previous href="#" iconOnly /></Pagination.Item>
      <Pagination.Item><Pagination.Next href="#" /></Pagination.Item>
    </Pagination.Content></Pagination>
  </main></LocaleProvider>)
  expect(screen.getByRole("navigation", { name: "ترقيم الصفحات" })).toBeInTheDocument()
  const previous = screen.getByRole("link", { name: "الصفحة السابقة" })
  expect(previous.querySelector("svg")?.getAttribute("class")).toMatch(/rtl:-scale-x-100/)
  expect(screen.getByRole("link", { name: "التالي" })).toBeInTheDocument()
})
