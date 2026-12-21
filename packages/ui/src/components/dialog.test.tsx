import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createRef } from "react"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Dialog } from "./dialog"

it("opens from a slotted trigger, names the dialog and restores focus on Escape", async () => {
  const user = userEvent.setup()
  const ref = createRef<HTMLDivElement>()
  render(<Dialog>
    <Dialog.Trigger asChild><button>Details</button></Dialog.Trigger>
    <Dialog.Content ref={ref} dir="rtl">
      <Dialog.Title>التفاصيل</Dialog.Title>
      <Dialog.Description>معلومات الملف</Dialog.Description>
      <Dialog.Close>إغلاق</Dialog.Close>
    </Dialog.Content>
  </Dialog>)
  const trigger = screen.getByRole("button")
  await user.tab()
  await user.keyboard("{Enter}")
  const dialog = screen.getByRole("dialog", { name: "التفاصيل" })
  expect(dialog).toBe(ref.current)
  expect(dialog).toHaveAttribute("dir", "rtl")
  expect(screen.getByRole("button", { name: "إغلاق" })).toHaveFocus()
  expect((await axe(dialog)).violations).toEqual([])
  await user.keyboard("{Escape}")
  await waitFor(() => expect(trigger).toHaveFocus())
  expect(screen.queryByRole("dialog")).toBeNull()
})

it("requests controlled opening without changing its own value", async () => {
  const onOpenChange = vi.fn()
  render(<Dialog open={false} onOpenChange={onOpenChange}><Dialog.Trigger>Read</Dialog.Trigger></Dialog>)
  await userEvent.click(screen.getByRole("button"))
  expect(onOpenChange).toHaveBeenCalledWith(true)
  expect(screen.getByRole("button")).toHaveAttribute("data-state", "closed")
})

it("traps Tab and Shift+Tab inside the open dialog and closes from the overlay", async () => {
  const user = userEvent.setup()
  const onOpenChange = vi.fn()
  render(<>
    <button>Outside</button>
    <Dialog defaultOpen onOpenChange={onOpenChange}>
      <Dialog.Content>
        <Dialog.Title>Rename page</Dialog.Title>
        <Dialog.Description>Pick a new title</Dialog.Description>
        <input aria-label="Title" />
        <Dialog.Close>Cancel</Dialog.Close>
      </Dialog.Content>
    </Dialog>
  </>)
  const field = screen.getByRole("textbox", { name: "Title" })
  const cancel = screen.getByRole("button", { name: "Cancel" })
  await waitFor(() => expect(field).toHaveFocus())
  await user.tab()
  expect(cancel).toHaveFocus()
  await user.tab()
  // Focus wraps inside the dialog and never reaches the page behind it.
  expect(screen.getByRole("button", { name: "Outside", hidden: true })).not.toHaveFocus()
  expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true)
  await user.tab({ shift: true })
  expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true)
  const overlay = document.querySelector(".kh-dialog-overlay")
  expect(overlay).not.toBeNull()
  await user.pointer({ keys: "[MouseLeft]", target: overlay! })
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  expect(onOpenChange).toHaveBeenCalledWith(false)
})
