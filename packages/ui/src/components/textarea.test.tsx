import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createRef } from "react"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Textarea } from "./textarea"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("types multiline text, forwards its ref and resets with the form", async () => {
  const user = userEvent.setup()
  const ref = createRef<HTMLTextAreaElement>()
  const onValueChange = vi.fn()
  const { container } = render(<form aria-label="Note">
    <label htmlFor="n">ملاحظة</label>
    <Textarea id="n" name="note" ref={ref} defaultValue="" onValueChange={onValueChange} />
  </form>)
  const field = screen.getByRole("textbox", { name: "ملاحظة" })
  await user.tab()
  expect(field).toHaveFocus()
  await user.keyboard("سطر{Enter}two")
  expect(ref.current?.value).toBe("سطر\ntwo")
  expect(onValueChange).toHaveBeenLastCalledWith("سطر\ntwo")
  container.querySelector("form")!.reset()
  expect(field).toHaveValue("")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("exposes invalid, loading, read-only and disabled states", async () => {
  const user = userEvent.setup()
  render(<>
    <Textarea aria-label="Bad" invalid />
    <Textarea aria-label="Busy" loading defaultValue="x" />
    <Textarea aria-label="Off" disabled />
  </>)
  expect(screen.getByRole("textbox", { name: "Bad" })).toHaveAttribute("aria-invalid", "true")
  const busy = screen.getByRole("textbox", { name: "Busy" })
  expect(busy).toHaveAttribute("aria-busy", "true")
  expect(busy).toHaveAttribute("readonly")
  await user.type(busy, "y")
  expect(busy).toHaveValue("x")
  await user.tab(); await user.tab(); await user.tab()
  expect(screen.getByRole("textbox", { name: "Off" })).not.toHaveFocus()
})
