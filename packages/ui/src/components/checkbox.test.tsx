import { render, screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Checkbox, type CheckboxProps } from "./checkbox"
import { Label } from "./label"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("toggles with Space, submits its value and restores defaults on reset", async () => {
  const user = userEvent.setup()
  let data: FormData | undefined
  const { container } = render(<form aria-label="Prefs" onSubmit={(e) => { e.preventDefault(); data = new FormData(e.currentTarget) }}>
    <Checkbox id="news" name="news" value="yes" />
    <Label htmlFor="news">النشرة</Label>
    <button type="submit">Save</button>
  </form>)
  const box = screen.getByRole("checkbox", { name: "النشرة" })
  await user.tab()
  expect(box).toHaveFocus()
  await user.keyboard(" ")
  expect(box).toHaveAttribute("aria-checked", "true")
  await user.click(screen.getByRole("button", { name: "Save" }))
  expect(data?.get("news")).toBe("yes")
  fireEvent.reset(container.querySelector("form")!)
  expect(box).toHaveAttribute("aria-checked", "false")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("supports indeterminate, controlled, invalid, loading and disabled states", async () => {
  const user = userEvent.setup()
  const onCheckedChange = vi.fn()
  function Parent(props: CheckboxProps) {
    const [checked, setChecked] = useState<CheckboxProps["checked"]>("indeterminate")
    return <Checkbox aria-label="All" checked={checked} onCheckedChange={(v) => { setChecked(v); onCheckedChange(v) }} {...props} />
  }
  render(<>
    <Parent invalid />
    <Checkbox aria-label="Busy" loading />
    <Checkbox aria-label="Off" disabled />
  </>)
  const all = screen.getByRole("checkbox", { name: "All" })
  expect(all).toHaveAttribute("aria-checked", "mixed")
  expect(all).toHaveAttribute("aria-invalid", "true")
  await user.click(all)
  expect(onCheckedChange).toHaveBeenCalledWith(true)
  expect(all).toHaveAttribute("aria-checked", "true")
  const busy = screen.getByRole("checkbox", { name: "Busy" })
  expect(busy).toHaveAttribute("aria-busy", "true")
  expect(busy).toBeDisabled()
  expect(screen.getByRole("checkbox", { name: "Off" })).toBeDisabled()
})
