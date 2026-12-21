import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { Tabs, type TabsProps } from "./tabs"

function Example(props: TabsProps) {
  return <Tabs {...props}>
    <Tabs.List aria-label="Section">
      <Tabs.Trigger value="first">One</Tabs.Trigger>
      <Tabs.Trigger value="second" disabled>Two</Tabs.Trigger>
      <Tabs.Trigger value="third">Three</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="first">Start</Tabs.Content>
    <Tabs.Content value="third">End</Tabs.Content>
  </Tabs>
}

it("moves in RTL order, skips disabled triggers and labels the active panel", async () => {
  const user = userEvent.setup()
  const { container } = render(<main><Example defaultValue="first" dir="rtl" /></main>)
  await user.tab()
  await user.keyboard("{ArrowLeft}")
  await waitFor(() => expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus())
  expect(screen.getByRole("tabpanel", { name: "Three" })).toHaveTextContent("End")
  await user.keyboard("{Home}")
  await waitFor(() => expect(screen.getByRole("tab", { name: "One" })).toHaveFocus())
  // jsdom lacks canvas. Color pairs are verified in the tokens package.
  expect((await axe(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([])
})

it("waits for controlled selection in manual activation mode", async () => {
  const onValueChange = vi.fn()
  const user = userEvent.setup()
  render(<Example orientation="vertical" value="first" onValueChange={onValueChange} activationMode="manual" />)
  await user.tab()
  await user.keyboard("{ArrowDown}")
  await waitFor(() => expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus())
  expect(onValueChange).not.toHaveBeenCalled()
  await user.keyboard("{Enter}")
  expect(onValueChange).toHaveBeenCalledWith("third")
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Start")
})

it("jumps to the last enabled tab with End and activates it automatically", async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Example defaultValue="first" onValueChange={onValueChange} />)
  await user.tab()
  await user.keyboard("{End}")
  await waitFor(() => expect(screen.getByRole("tab", { name: "Three" })).toHaveFocus())
  expect(onValueChange).toHaveBeenCalledWith("third")
  expect(screen.getByRole("tab", { name: "Three" })).toHaveAttribute("aria-selected", "true")
  await user.tab()
  expect(screen.getByRole("tabpanel")).toHaveFocus()
})
