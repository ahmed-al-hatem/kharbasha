import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Combobox } from "./combobox"
import { Field } from "./field"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }
const cities = [
  { value: "dam", label: "Damascus" },
  { value: "alp", label: "Aleppo" },
  { value: "hom", label: "Homs" },
  { value: "lat", label: "Latakia", disabled: true },
]

it("opens, searches, picks one value and submits it through a hidden input", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<main><form>
    <Field>
      <Field.Label>City</Field.Label>
      <Combobox options={cities} name="city" onValueChange={change} />
    </Field>
  </form></main>)
  const trigger = screen.getByRole("combobox", { name: "City" })
  expect((await axe(container, noCanvas)).violations).toEqual([])
  await user.click(trigger)
  const search = await screen.findByRole("combobox", { name: "Search" })
  await waitFor(() => expect(search).toHaveFocus())
  await user.type(search, "ale")
  await user.keyboard("{Enter}")
  expect(change).toHaveBeenCalledWith("alp")
  await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
  expect(trigger).toHaveTextContent("Aleppo")
  expect(new FormData(container.querySelector("form")!).get("city")).toBe("alp")
})

it("keeps several values as removable chips and drops the last with Backspace", async () => {
  const user = userEvent.setup()
  const { container } = render(<form><Combobox multiple aria-label="Stack" name="stack" defaultValue={["dam", "hom"]} options={cities} /></form>)
  expect(screen.getByText("Damascus")).toBeInTheDocument()
  await user.click(screen.getByRole("button", { name: "Remove Damascus" }))
  expect(screen.queryByText("Damascus")).toBeNull()
  await user.click(screen.getByRole("combobox", { name: "Stack" }))
  const search = await screen.findByRole("combobox", { name: "Search" })
  await waitFor(() => expect(search).toHaveFocus())
  await user.keyboard("{Backspace}")
  expect(screen.queryByRole("button", { name: "Remove Homs" })).toBeNull()
  await user.type(search, "Dam")
  await user.keyboard("{Enter}")
  expect(screen.getByRole("listbox")).toBeInTheDocument()
  expect(new FormData(container.querySelector("form")!).getAll("stack")).toEqual(["dam"])
})

it("offers to add text that matches nothing", async () => {
  const user = userEvent.setup()
  const create = vi.fn()
  render(<Combobox aria-label="Tag" options={cities} onCreate={create} />)
  await user.click(screen.getByRole("combobox", { name: "Tag" }))
  const search = await screen.findByRole("combobox", { name: "Search" })
  await waitFor(() => expect(search).toHaveFocus())
  await user.type(search, "Hama")
  await user.keyboard("{Enter}")
  expect(create).toHaveBeenCalledWith("Hama")
})
