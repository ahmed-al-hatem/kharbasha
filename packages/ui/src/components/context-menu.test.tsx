import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { ContextMenu } from "./context-menu"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("opens on right click, moves with arrows and runs an item", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<main>
    <ContextMenu>
      <ContextMenu.Trigger><div>Card</div></ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Card actions">
        <ContextMenu.Item onSelect={() => onSelect("copy")}>Copy<ContextMenu.Shortcut>Ctrl C</ContextMenu.Shortcut></ContextMenu.Item>
        <ContextMenu.Item disabled>Move</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item destructive onSelect={() => onSelect("delete")}>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  </main>)
  fireEvent.contextMenu(screen.getByText("Card"))
  const menu = await screen.findByRole("menu", { name: "Card actions" })
  expect(menu.className).toMatch(/kh-context-panel/)
  expect((await axe(menu, noCanvas)).violations).toEqual([])
  await user.keyboard("{ArrowDown}")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: /Copy/ })).toHaveFocus())
  await user.keyboard("{ArrowDown}")
  expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus()
  expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute("data-variant", "destructive")
  await user.keyboard("{Enter}")
  expect(onSelect).toHaveBeenCalledWith("delete")
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
})
