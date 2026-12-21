import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Collapsible } from "./collapsible";
it("supports keyboard disclosure and accessible expanded state", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <main>
      <Collapsible defaultOpen>
        <Collapsible.Trigger>What is a token?</Collapsible.Trigger>
        <Collapsible.Content>A reusable design value.</Collapsible.Content>
      </Collapsible>
    </main>,
  );
  await user.tab();
  const button = screen.getByText("What is a token?");
  expect(button).toHaveFocus();

  await user.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-expanded", "false");
  await user.keyboard(" ");
  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("waits for controlled changes", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Collapsible open onOpenChange={change}>
      <Collapsible.Trigger>What is a token?</Collapsible.Trigger>
      <Collapsible.Content>A reusable design value.</Collapsible.Content>
    </Collapsible>,
  );
  await user.click(screen.getByText("What is a token?"));
  expect(change).toHaveBeenCalledWith(false);
  expect(screen.getByText("A reusable design value.")).toBeVisible();
});
