import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Switch } from "./switch"
import { Label } from "./label"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("toggles with Space and Enter and submits its value", async () => {
  const user = userEvent.setup()
  let data: FormData | undefined
  const { container } = render(<form aria-label="F" dir="rtl" onSubmit={(e) => { e.preventDefault(); data = new FormData(e.currentTarget) }}>
    <Switch id="sync" name="sync" value="on" />
    <Label htmlFor="sync">مزامنة</Label>
    <button type="submit">Save</button>
  </form>)
  const toggle = screen.getByRole("switch", { name: "مزامنة" })
  await user.tab()
  expect(toggle).toHaveFocus()
  await user.keyboard(" ")
  expect(toggle).toHaveAttribute("aria-checked", "true")
  await user.keyboard("{Enter}")
  expect(toggle).toHaveAttribute("aria-checked", "false")
  await user.keyboard(" ")
  await user.click(screen.getByRole("button", { name: "Save" }))
  expect(data?.get("sync")).toBe("on")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("respects controlled checked, loading, invalid and disabled", async () => {
  const user = userEvent.setup()
  const onCheckedChange = vi.fn()
  render(<>
    <Switch aria-label="Ctl" checked={false} onCheckedChange={onCheckedChange} invalid size="lg" />
    <Switch aria-label="Busy" loading />
    <Switch aria-label="Off" disabled />
  </>)
  const ctl = screen.getByRole("switch", { name: "Ctl" })
  await user.click(ctl)
  expect(onCheckedChange).toHaveBeenCalledWith(true)
  expect(ctl).toHaveAttribute("aria-checked", "false")
  expect(ctl).toHaveAttribute("aria-invalid", "true")
  expect(ctl).toHaveAttribute("data-size", "lg")
  expect(screen.getByRole("switch", { name: "Busy" })).toHaveAttribute("aria-busy", "true")
  expect(screen.getByRole("switch", { name: "Busy" })).toBeDisabled()
  expect(screen.getByRole("switch", { name: "Off" })).toBeDisabled()
})
