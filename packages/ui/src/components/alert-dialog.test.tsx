import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { AlertDialog } from "./alert-dialog"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

function Example({ onDelete = () => {} }: { onDelete?: () => void }) {
  return <AlertDialog>
    <AlertDialog.Trigger>Delete page</AlertDialog.Trigger>
    <AlertDialog.Content stamp="Cannot be undone">
      <AlertDialog.Title>Delete “Landing page”?</AlertDialog.Title>
      <AlertDialog.Description>The page and its comments go away for everyone.</AlertDialog.Description>
      <AlertDialog.Footer>
        <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
        <AlertDialog.Action onClick={onDelete}>Delete page</AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog>
}

it("opens as an alertdialog with focus on Cancel and closes on Escape", async () => {
  const user = userEvent.setup()
  const { baseElement } = render(<main><Example /></main>)
  await user.click(screen.getByRole("button", { name: "Delete page" }))
  const dialog = await screen.findByRole("alertdialog", { name: "Delete “Landing page”?" })
  expect(dialog).toHaveAccessibleDescription("The page and its comments go away for everyone.")
  expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus()
  expect(baseElement.querySelector(".kh-alert-dialog-stamp")).toHaveAttribute("aria-hidden", "true")
  expect((await axe(baseElement, noCanvas)).violations).toEqual([])
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull())
})

it("runs the action and ignores clicks on the backdrop", async () => {
  const user = userEvent.setup()
  const onDelete = vi.fn()
  const { baseElement } = render(<Example onDelete={onDelete} />)
  await user.click(screen.getByRole("button", { name: "Delete page" }))
  await screen.findByRole("alertdialog")
  const overlay = baseElement.querySelector(".kh-dialog-overlay") as HTMLElement
  await user.click(overlay)
  expect(screen.getByRole("alertdialog")).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "Delete page", hidden: false }))
  expect(onDelete).toHaveBeenCalledOnce()
})
