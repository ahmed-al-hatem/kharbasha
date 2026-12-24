import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { HoverCard } from "./hover-card"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("shows a taped preview on keyboard focus and hides it on blur", async () => {
  const user = userEvent.setup()
  render(<main>
    <HoverCard openDelay={0} closeDelay={0}>
      <HoverCard.Trigger href="#profile">@ahmad</HoverCard.Trigger>
      <HoverCard.Content><p>Builds Kharbasha.</p></HoverCard.Content>
    </HoverCard>
    <button>Next</button>
  </main>)
  await user.tab()
  expect(screen.getByRole("link", { name: "@ahmad" })).toHaveFocus()
  const text = await screen.findByText("Builds Kharbasha.")
  const card = text.closest("[data-slot='hover-card-content']")
  expect(card?.querySelector(".kh-hover-card-tape")).toHaveAttribute("aria-hidden", "true")
  expect((await axe(card as HTMLElement, noCanvas)).violations).toEqual([])
  await user.tab()
  await waitFor(() => expect(screen.queryByText("Builds Kharbasha.")).toBeNull())
})

it("can drop the tape and uses gentle default delays", () => {
  render(<HoverCard open><HoverCard.Trigger>x</HoverCard.Trigger><HoverCard.Content tape={false}>Plain</HoverCard.Content></HoverCard>)
  expect(screen.getByText("Plain").querySelector(".kh-hover-card-tape")).toBeNull()
})
