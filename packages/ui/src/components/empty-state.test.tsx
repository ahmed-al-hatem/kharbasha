import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Inbox } from "lucide-react"
import { EmptyState } from "./empty-state"
import { Button } from "./button"
import { Icon } from "./icon"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("shows a heading, hides the drawing and keeps actions reachable", async () => {
  const { container } = render(<main dir="rtl">
    <EmptyState>
      <EmptyState.Icon><Icon icon={Inbox} /></EmptyState.Icon>
      <EmptyState.Title>ما في مشاريع لسا</EmptyState.Title>
      <EmptyState.Description>ابدأ واحد من قالب.</EmptyState.Description>
      <EmptyState.Actions><Button>مشروع جديد</Button></EmptyState.Actions>
    </EmptyState>
  </main>)
  expect(screen.getByRole("heading", { level: 3, name: "ما في مشاريع لسا" })).toBeInTheDocument()
  expect(container.querySelector("[data-slot='empty-state-icon']")).toHaveAttribute("aria-hidden", "true")
  expect(screen.getByRole("button", { name: "مشروع جديد" })).toBeInTheDocument()
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("supports the inline variant and another heading level", () => {
  render(<EmptyState variant="inline" data-testid="e">
    <EmptyState.Title asChild><h2>No results</h2></EmptyState.Title>
  </EmptyState>)
  expect(screen.getByTestId("e")).toHaveAttribute("data-variant", "inline")
  expect(screen.getByRole("heading", { level: 2, name: "No results" })).toBeInTheDocument()
})
