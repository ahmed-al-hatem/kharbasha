import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Accordion } from "./accordion";
it("supports keyboard disclosure and accessible expanded state", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <main>
      <Accordion type="single" collapsible defaultValue="first">
        <Accordion.Item value="first">
          <Accordion.Trigger>What is a token?</Accordion.Trigger>
          <Accordion.Content>A reusable design value.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="second" disabled>
          <Accordion.Trigger>Unavailable</Accordion.Trigger>
          <Accordion.Content>Later</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="third">
          <Accordion.Trigger>More</Accordion.Trigger>
          <Accordion.Content>Details</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </main>,
  );
  await user.tab();
  const button = screen.getByText("What is a token?");
  expect(button).toHaveFocus();
  await user.keyboard("{End}");
  expect(screen.getByText("More")).toHaveFocus();
  await user.keyboard("{Home}");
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
    <Accordion type="single" collapsible value="first" onValueChange={change}>
      <Accordion.Item value="first">
        <Accordion.Trigger>What is a token?</Accordion.Trigger>
        <Accordion.Content>A reusable design value.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="second" disabled>
        <Accordion.Trigger>Unavailable</Accordion.Trigger>
        <Accordion.Content>Later</Accordion.Content>
      </Accordion.Item>
    </Accordion>,
  );
  await user.click(screen.getByText("What is a token?"));
  expect(change).toHaveBeenCalledWith("");
  expect(screen.getByText("A reusable design value.")).toBeVisible();
});
