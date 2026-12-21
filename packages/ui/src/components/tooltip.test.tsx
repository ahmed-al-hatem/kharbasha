import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Tooltip } from "./tooltip"

it("describes a focused trigger and dismisses with Escape", async () => {
  const user = userEvent.setup()
  const main = document.body.appendChild(document.createElement("main"))
  render(<Tooltip.Provider>
    <Tooltip>
      <Tooltip.Trigger asChild><button>Save</button></Tooltip.Trigger>
      <Tooltip.Content portalContainer={main}>Save locally</Tooltip.Content>
    </Tooltip>
  </Tooltip.Provider>, { container: main })
  await user.tab()
  const trigger = screen.getByRole("button")
  expect(await screen.findByRole("tooltip")).toHaveTextContent("Save locally")
  expect(trigger).toHaveAccessibleDescription("Save locally")
  // jsdom lacks canvas. Color pairs are verified in the tokens package.
  expect((await axe(main, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([])
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull())
  expect(trigger).toHaveFocus()
})

it("respects controlled visibility", async () => {
  const onOpenChange = vi.fn()
  render(<Tooltip.Provider>
    <Tooltip open={false} onOpenChange={onOpenChange}>
      <Tooltip.Trigger>Save</Tooltip.Trigger>
      <Tooltip.Content>Save locally</Tooltip.Content>
    </Tooltip>
  </Tooltip.Provider>)
  await userEvent.tab()
  expect(onOpenChange).toHaveBeenCalledWith(true)
  expect(screen.queryByRole("tooltip")).toBeNull()
})
