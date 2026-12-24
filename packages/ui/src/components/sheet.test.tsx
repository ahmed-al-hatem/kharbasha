import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Sheet } from "./sheet"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("opens a labelled side panel from the inline end and closes with its button", async () => {
  const user = userEvent.setup()
  const { baseElement } = render(<main>
    <Sheet>
      <Sheet.Trigger>Edit profile</Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Edit profile</Sheet.Title>
          <Sheet.Description>Changes save when you press Save.</Sheet.Description>
        </Sheet.Header>
        <Sheet.Footer><Sheet.Close>Cancel</Sheet.Close></Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  </main>)
  await user.click(screen.getByRole("button", { name: "Edit profile" }))
  const sheet = await screen.findByRole("dialog", { name: "Edit profile" })
  expect(sheet).toHaveAttribute("data-side", "end")
  expect((await axe(baseElement, noCanvas)).violations).toEqual([])
  await user.click(screen.getByRole("button", { name: "Close" }))
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})

it("takes a side, reads direction and translates the close label", () => {
  render(<LocaleProvider locale="ar"><main dir="rtl">
    <Sheet defaultOpen>
      <Sheet.Content side="bottom" dir="rtl">
        <Sheet.Title>الفلاتر</Sheet.Title>
        <Sheet.Description>اختار</Sheet.Description>
      </Sheet.Content>
    </Sheet>
  </main></LocaleProvider>)
  const sheet = screen.getByRole("dialog", { name: "الفلاتر" })
  expect(sheet).toHaveAttribute("data-side", "bottom")
  expect(sheet).toHaveAttribute("dir", "rtl")
  expect(screen.getByRole("button", { name: "إغلاق" })).toBeInTheDocument()
})
