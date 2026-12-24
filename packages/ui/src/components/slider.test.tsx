import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Slider } from "./slider"
import { Field } from "./field"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("takes its name from a Field, moves with the keyboard and submits through a hidden input", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><form>
    <Field>
      <Field.Label>Volume</Field.Label>
      <Slider name="volume" defaultValue={[40]} step={10} onValueChange={change} />
      <Field.Description>Applies to every speaker.</Field.Description>
    </Field>
  </form></main>)
  const thumb = screen.getByRole("slider", { name: "Volume" })
  expect(thumb).toHaveAttribute("aria-valuenow", "40")
  expect(thumb).toHaveAccessibleDescription("Applies to every speaker.")
  expect((await axe(container, noCanvas)).violations).toEqual([])
  thumb.focus()
  await user.keyboard("{ArrowRight}")
  expect(change).toHaveBeenLastCalledWith([50])
  await user.keyboard("{End}")
  expect(thumb).toHaveAttribute("aria-valuenow", "100")
  expect(new FormData(container.querySelector("form")!).get("volume")).toBe("100")
})

it("keeps two thumbs for a range and names each one", () => {
  render(<Slider defaultValue={[20, 80]} thumbLabels={["Minimum price", "Maximum price"]} />)
  expect(screen.getByRole("slider", { name: "Minimum price" })).toHaveAttribute("aria-valuenow", "20")
  expect(screen.getByRole("slider", { name: "Maximum price" })).toHaveAttribute("aria-valuenow", "80")
})

it("lowers the value with the right arrow in RTL and shows the value note", async () => {
  const user = userEvent.setup()
  render(<LocaleProvider locale="ar-SY"><Slider dir="rtl" aria-label="السطوع" defaultValue={[0.5]} showValue digits="arab" format={{ style: "percent", maximumFractionDigits: 0 }} max={1} step={0.1} /></LocaleProvider>)
  const thumb = screen.getByRole("slider", { name: "السطوع" })
  thumb.focus()
  await user.keyboard("{ArrowRight}")
  expect(Number(thumb.getAttribute("aria-valuenow"))).toBeCloseTo(0.4)
  expect(thumb).toHaveAttribute("aria-valuetext", expect.stringContaining("٤٠٪"))
  expect(thumb.querySelector(".kh-slider-value")).toHaveTextContent(/٤٠٪/)
})
