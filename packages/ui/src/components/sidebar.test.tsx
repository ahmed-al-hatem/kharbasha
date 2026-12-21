import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";
import { Sidebar } from "./sidebar";
it("collapses on mobile, supports keyboard navigation and links its content", async () => {
  const listener = vi.fn();
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: listener,
    removeEventListener: vi.fn(),
  }));
  const root = document.documentElement;
  const token = "--breakpoint-paper-900";
  root.style.setProperty(token, "var(--breakpoint)");
  try {
    const { container } = render(
      <Sidebar dir="rtl">
        <Sidebar.Trigger>قائمة</Sidebar.Trigger>
        <Sidebar.Content>
          <a href="#docs">الوثائق</a>
        </Sidebar.Content>
      </Sidebar>,
    );
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    const user = userEvent.setup();
    await user.tab();
    await user.keyboard("{Enter}");
    await user.tab();
    expect(screen.getByRole("link")).toHaveFocus();
    expect(
      (
        await axe(container, {
          rules: { "color-contrast": { enabled: false } },
        })
      ).violations,
    ).toEqual([]);
  } finally {
    root.style.removeProperty(token);
    vi.unstubAllGlobals();
  }
});
it("allows a parent to control visibility", async () => {
  const onOpenChange = vi.fn();
  render(
    <Sidebar open={false} onOpenChange={onOpenChange}>
      <Sidebar.Trigger>Read</Sidebar.Trigger>
    </Sidebar>,
  );
  await userEvent.click(screen.getByRole("button"));
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
});

it("hides responsive content on narrow screens until the media query is read", async () => {
  const { renderToString } = await import("react-dom/server");
  const html = renderToString(
    <Sidebar>
      <Sidebar.Trigger>Menu</Sidebar.Trigger>
      <Sidebar.Content>Links</Sidebar.Content>
    </Sidebar>,
  );
  // Server output: marked pending, content hidden below paper-900 by CSS only.
  expect(html).toContain("data-pending");
  expect(html).toContain("max-paper-900:group-data-pending/sidebar:hidden");
  render(
    <Sidebar defaultOpen>
      <Sidebar.Trigger>Menu</Sidebar.Trigger>
    </Sidebar>,
  );
  expect(screen.getByRole("button").closest("[data-slot=sidebar]")).not.toHaveAttribute("data-pending");
});
