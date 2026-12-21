import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import { ArrowRight } from "lucide-react";
import { IconButton } from "./icon-button";
import { Icon } from "./icon";
it("keeps an accessible name, mirrors directional icons and blocks reactivation", async () => {
  const click = vi.fn(),
    user = userEvent.setup();
  const el = (loading = false) => (
    <IconButton aria-label="التالي" dir="rtl" onClick={click} loading={loading}>
      <Icon icon={ArrowRight} directional />
    </IconButton>
  );
  const view = render(el());
  const btn = screen.getByRole("button", { name: "التالي" });
  expect(btn.querySelector("svg")).toHaveClass("rtl:-scale-x-100");
  await user.tab();
  await user.keyboard("{Enter} ");
  expect(click).toHaveBeenCalledTimes(2);
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
  view.rerender(el(true));
  expect(btn).toBeDisabled();
  expect(btn).toHaveAttribute("aria-busy", "true");
});
it("slots links without nesting interactive elements", () => {
  render(
    <IconButton asChild aria-label="Index">
      <a href="#index">↗</a>
    </IconButton>,
  );
  expect(screen.getByRole("link", { name: "Index" })).toHaveAttribute(
    "href",
    "#index",
  );
});
