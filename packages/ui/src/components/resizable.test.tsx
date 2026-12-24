import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Resizable } from "./resizable"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("renders panels with a focusable handle between them", async () => {
  const { container } = render(<main>
    <Resizable dir="rtl" style={{ height: "20rem" }}>
      <Resizable.Panel defaultSize="30%" minSize="20%"><p>الملفات</p></Resizable.Panel>
      <Resizable.Handle aria-label="Resize the file list" />
      <Resizable.Panel><p>المحرر</p></Resizable.Panel>
    </Resizable>
  </main>)
  const handle = screen.getByRole("separator", { name: "Resize the file list" })
  expect(handle).toHaveAttribute("tabindex", "0")
  expect(handle).toHaveAttribute("aria-orientation", "vertical")
  expect(container.querySelector("[data-slot='resizable-panel-group']")).toHaveAttribute("dir", "ltr")
  expect(screen.getByText("الملفات").closest("[dir]")).toHaveAttribute("dir", "rtl")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("stacks panels when vertical", () => {
  render(<Resizable orientation="vertical">
    <Resizable.Panel>Top</Resizable.Panel>
    <Resizable.Handle aria-label="Resize" withHandle={false} />
    <Resizable.Panel>Bottom</Resizable.Panel>
  </Resizable>)
  const handle = screen.getByRole("separator", { name: "Resize" })
  expect(handle).toHaveAttribute("aria-orientation", "horizontal")
  expect(handle.querySelector(".kh-resizable-grip")).toBeNull()
})
