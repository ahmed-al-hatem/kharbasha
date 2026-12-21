import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { RadioGroup, type RadioGroupProps } from "./radio-group"
import { Label } from "./label"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

function Example(props: RadioGroupProps) {
  return <RadioGroup aria-label="Paper" name="paper" {...props}>
    {[["grid", "مربعات"], ["lined", "مسطر", true], ["plain", "سادة"]].map(([value, text, disabled]) => (
      <div key={value as string} className="flex gap-2">
        <RadioGroup.Item id={value as string} value={value as string} disabled={!!disabled} />
        <Label htmlFor={value as string}>{text}</Label>
      </div>
    ))}
  </RadioGroup>
}

it("uses one tab stop, skips disabled items with arrows and submits the choice", async () => {
  const user = userEvent.setup()
  let data: FormData | undefined
  const { container } = render(<form aria-label="F" onSubmit={(e) => { e.preventDefault(); data = new FormData(e.currentTarget) }}>
    <Example defaultValue="grid" dir="rtl" />
    <button type="submit">Save</button>
  </form>)
  await user.tab()
  expect(screen.getByRole("radio", { name: "مربعات" })).toHaveFocus()
  // Hold the key: Radix moves focus on a timer and checks while the arrow is down.
  await user.keyboard("{ArrowDown>}")
  await waitFor(() => expect(screen.getByRole("radio", { name: "سادة" })).toHaveFocus())
  await waitFor(() => expect(screen.getByRole("radio", { name: "سادة" })).toBeChecked())
  await user.keyboard("{/ArrowDown}")
  await user.tab()
  expect(screen.getByRole("button", { name: "Save" })).toHaveFocus()
  await user.keyboard("{Enter}")
  expect(data?.get("paper")).toBe("plain")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("waits for the controlled value and reports invalid state", async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Example value="grid" onValueChange={onValueChange} invalid orientation="horizontal" />)
  expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-invalid", "true")
  expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "horizontal")
  await user.click(screen.getByRole("radio", { name: "سادة" }))
  expect(onValueChange).toHaveBeenCalledWith("plain")
  expect(screen.getByRole("radio", { name: "مربعات" })).toBeChecked()
})
