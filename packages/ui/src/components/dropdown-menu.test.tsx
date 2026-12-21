import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { DropdownMenu, type DropdownMenuProps } from "./dropdown-menu"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

function Example({ onSelect = () => {}, ...props }: DropdownMenuProps & { onSelect?: (v: string) => void }) {
  const [grid, setGrid] = useState(true)
  const [ink, setInk] = useState("blue")
  return <DropdownMenu {...props}>
    <DropdownMenu.Trigger>Page</DropdownMenu.Trigger>
    <DropdownMenu.Content aria-label="Page actions">
      <DropdownMenu.Label>Notebook</DropdownMenu.Label>
      <DropdownMenu.Item onSelect={() => onSelect("rename")}>Rename<DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut></DropdownMenu.Item>
      <DropdownMenu.Item disabled onSelect={() => onSelect("share")}>Share</DropdownMenu.Item>
      <DropdownMenu.Item onSelect={() => onSelect("copy")}>Copy</DropdownMenu.Item>
      <DropdownMenu.CheckboxItem checked={grid} onCheckedChange={setGrid}>Show grid</DropdownMenu.CheckboxItem>
      <DropdownMenu.Separator />
      <DropdownMenu.RadioGroup value={ink} onValueChange={setInk}>
        <DropdownMenu.RadioItem value="blue">Blue ink</DropdownMenu.RadioItem>
        <DropdownMenu.RadioItem value="red">Red ink</DropdownMenu.RadioItem>
      </DropdownMenu.RadioGroup>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger>Export</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.Item onSelect={() => onSelect("pdf")}>PDF</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
      <DropdownMenu.Item destructive onSelect={() => onSelect("delete")}>Delete</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
}

it("opens from the keyboard, uses roving focus with Home, End and typeahead, and restores focus", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  const { baseElement } = render(<main><Example onSelect={onSelect} /></main>)
  const trigger = screen.getByRole("button", { name: "Page" })
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard("{Enter}")
  const menu = await screen.findByRole("menu")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: /Rename/ })).toHaveFocus())
  expect((await axe(menu, noCanvas)).violations).toEqual([])
  await user.keyboard("{ArrowDown}")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Copy" })).toHaveFocus())
  await user.keyboard("{End}")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus())
  await user.keyboard("{Home}")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: /Rename/ })).toHaveFocus())
  await user.keyboard("s")
  await waitFor(() => expect(screen.getByRole("menuitemcheckbox", { name: "Show grid" })).toHaveFocus())
  // Space right after typing is part of the typeahead query, so select with Enter.
  await user.keyboard("{Enter}")
  await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  await waitFor(() => expect(trigger).toHaveFocus())
  await user.keyboard("{ArrowDown}")
  await screen.findByRole("menu")
  expect(screen.getByRole("menuitemcheckbox", { name: "Show grid" })).toHaveAttribute("aria-checked", "false")
  await user.keyboard("{Escape}")
  await waitFor(() => expect(trigger).toHaveFocus())
  expect(onSelect).not.toHaveBeenCalled()
  expect(baseElement.querySelector("[role=menu]")).toBeNull()
})

it("opens submenus toward the inline end in RTL and selects radio items", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<Example dir="rtl" onSelect={onSelect} />)
  await user.click(screen.getByRole("button", { name: "Page" }))
  await screen.findByRole("menu")
  await user.click(screen.getByRole("menuitemradio", { name: "Red ink" }))
  await user.click(screen.getByRole("button", { name: "Page" }))
  expect(await screen.findByRole("menuitemradio", { name: "Red ink" })).toHaveAttribute("aria-checked", "true")
  const sub = screen.getByRole("menuitem", { name: "Export" })
  sub.focus()
  await user.keyboard("{ArrowLeft}")
  await waitFor(() => expect(screen.getByRole("menuitem", { name: "PDF" })).toHaveFocus())
  await user.keyboard("{ArrowRight}")
  await waitFor(() => expect(sub).toHaveFocus())
  await user.keyboard("{ArrowLeft}{Enter}")
  await waitFor(() => expect(onSelect).toHaveBeenCalledWith("pdf"))
})
