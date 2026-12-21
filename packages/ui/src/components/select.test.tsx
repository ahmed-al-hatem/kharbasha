import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi, beforeAll } from "vitest"
import { axe } from "vitest-axe"
import { Select, type SelectProps } from "./select"
import { Label } from "./label"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

beforeAll(() => {
  // Radix Select uses pointer capture APIs that jsdom lacks.
  Element.prototype.hasPointerCapture ??= () => false
  Element.prototype.releasePointerCapture ??= () => {}
})

function Example(props: SelectProps) {
  return <>
    <Label htmlFor="paper">الورق</Label>
    <Select name="paper" {...props}>
      <Select.Trigger id="paper" placeholder="اختر" />
      <Select.Content>
        <Select.Group>
          <Select.Label>Ruled</Select.Label>
          <Select.Item value="grid">Grid</Select.Item>
          <Select.Item value="lined" disabled>Lined</Select.Item>
          <Select.Item value="dotted">Dotted</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Item value="plain">Plain</Select.Item>
      </Select.Content>
    </Select>
  </>
}

it("opens from the keyboard, skips disabled options, selects with Enter and restores focus", async () => {
  const user = userEvent.setup()
  let data: FormData | undefined
  const { container } = render(<form aria-label="F" onSubmit={(e) => { e.preventDefault(); data = new FormData(e.currentTarget) }}>
    <Example defaultValue="grid" />
    <button type="submit">Save</button>
  </form>)
  const trigger = screen.getByRole("combobox", { name: "الورق" })
  expect((await axe(container, noCanvas)).violations).toEqual([])
  await user.tab()
  expect(trigger).toHaveFocus()
  await user.keyboard("{Enter}")
  const list = await screen.findByRole("listbox")
  await waitFor(() => expect(screen.getByRole("option", { name: "Grid" })).toHaveFocus())
  expect(list).toBeInTheDocument()
  await user.keyboard("{ArrowDown}")
  await waitFor(() => expect(screen.getByRole("option", { name: "Dotted" })).toHaveFocus())
  await user.keyboard("{End}")
  await waitFor(() => expect(screen.getByRole("option", { name: "Plain" })).toHaveFocus())
  await user.keyboard("{Home}")
  await waitFor(() => expect(screen.getByRole("option", { name: "Grid" })).toHaveFocus())
  await user.keyboard("{ArrowDown}{Enter}")
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
  expect(trigger).toHaveFocus()
  expect(trigger).toHaveTextContent("Dotted")
  await user.click(screen.getByRole("button", { name: "Save" }))
  expect(data?.get("paper")).toBe("dotted")
})

it("closes on Escape without changing the value and supports typeahead", async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Example value="grid" onValueChange={onValueChange} dir="rtl" />)
  const trigger = screen.getByRole("combobox")
  trigger.focus()
  await user.keyboard("{ArrowDown}")
  await screen.findByRole("listbox")
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
  expect(trigger).toHaveFocus()
  expect(onValueChange).not.toHaveBeenCalled()
  expect(trigger).toHaveAttribute("dir", "rtl")
  await user.keyboard("p")
  expect(onValueChange).toHaveBeenCalledWith("plain")
})

it("exposes invalid, loading and disabled states on the trigger", () => {
  render(<>
    <Select invalid><Select.Trigger aria-label="Bad" placeholder="—" /></Select>
    <Select loading><Select.Trigger aria-label="Busy" placeholder="—" /></Select>
    <Select disabled><Select.Trigger aria-label="Off" placeholder="—" /></Select>
  </>)
  expect(screen.getByRole("combobox", { name: "Bad" })).toHaveAttribute("aria-invalid", "true")
  const busy = screen.getByRole("combobox", { name: "Busy" })
  expect(busy).toHaveAttribute("aria-busy", "true")
  expect(busy).toBeDisabled()
  expect(screen.getByRole("combobox", { name: "Off" })).toBeDisabled()
})
