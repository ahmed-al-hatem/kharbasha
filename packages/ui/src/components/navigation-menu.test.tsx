import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect } from "vitest";
import { axe } from "vitest-axe";
import { NavigationMenu } from "./navigation-menu";
it("indicates the current page and opens a submenu from the keyboard", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <NavigationMenu aria-label="Site" dir="rtl">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Link active href="/">
            Home
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>More</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/docs">Docs</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>,
  );
  expect(screen.getByText("Home")).toHaveAttribute("aria-current", "page");
  await user.tab();
  await user.tab();
  const trigger = screen.getByRole("button");
  expect(trigger).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(screen.getByText("Docs")).toHaveFocus());
  await user.keyboard("{Escape}");
  expect(trigger).toHaveFocus();
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
