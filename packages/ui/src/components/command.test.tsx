import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Command } from "./command"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

function Palette({ onSelect = () => {} }: { onSelect?: (v: string) => void }) {
  return <Command>
    <Command.Input placeholder="Search" />
    <Command.List>
      <Command.Group heading="Components">
        <Command.Item onSelect={onSelect}>Dialog</Command.Item>
        <Command.Item onSelect={onSelect}>Alert Dialog</Command.Item>
        <Command.Item disabled onSelect={onSelect}>Drawer</Command.Item>
      </Command.Group>
      <Command.Separator />
      <Command.Group heading="Actions">
        <Command.Item keywords={["dark", "light"]} onSelect={onSelect}>Switch theme<Command.Shortcut>Ctrl J</Command.Shortcut></Command.Item>
      </Command.Group>
      <Command.Empty />
    </Command.List>
  </Command>
}

it("filters as you type, keeps the first match active and runs it with Enter", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  const { container } = render(<main><Palette onSelect={onSelect} /></main>)
  const input = screen.getByRole("combobox", { name: "Search" })
  await waitFor(() => expect(input).toHaveAttribute("aria-activedescendant"))
  await user.type(input, "dia")
  expect(screen.getByRole("option", { name: "Dialog" })).toBeVisible()
  expect(screen.getByRole("option", { name: "Alert Dialog" })).toBeVisible()
  expect(screen.queryByRole("option", { name: /Switch theme/ })).toBeNull()
  expect(screen.queryByRole("group", { name: "Actions" })).toBeNull()
  expect(container.querySelector("mark")).toHaveTextContent("Dia")
  await user.keyboard("{ArrowDown}")
  expect(input.getAttribute("aria-activedescendant")).toBe(screen.getByRole("option", { name: "Alert Dialog" }).id)
  expect(screen.getByRole("option", { name: "Alert Dialog" })).toHaveAttribute("aria-selected", "true")
  await user.keyboard("{Enter}")
  expect(onSelect).toHaveBeenCalledWith("Alert Dialog")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("skips disabled items, finds keywords and shows a translated empty state", async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<LocaleProvider locale="ar"><main dir="rtl"><Palette onSelect={onSelect} /></main></LocaleProvider>)
  const input = screen.getByRole("combobox", { name: "بحث" })
  await user.type(input, "dark")
  expect(screen.getByRole("option", { name: /Switch theme/ })).toBeVisible()
  await user.clear(input)
  await user.type(input, "dr")
  await user.keyboard("{Enter}")
  expect(onSelect).not.toHaveBeenCalled()
  await user.clear(input)
  await user.type(input, "zzz")
  expect(screen.getByRole("status")).toHaveTextContent("ما في نتائج")
})

it("opens the dialog with its hotkey", async () => {
  const user = userEvent.setup()
  render(<Command.Dialog title="Command palette" hotkey="k">
    <Command.Input />
    <Command.List><Command.Item>Dialog</Command.Item></Command.List>
  </Command.Dialog>)
  expect(screen.queryByRole("dialog")).toBeNull()
  await user.keyboard("{Control>}k{/Control}")
  expect(await screen.findByRole("dialog", { name: "Command palette" })).toBeInTheDocument()
  expect(screen.getByRole("combobox")).toHaveFocus()
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})
