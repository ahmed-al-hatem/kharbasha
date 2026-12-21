import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import { Button } from "./button";

it("preserves native keyboard activation, class overrides, and ref", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLButtonElement>();
  const click = vi.fn();
  const view = render(
    <Button ref={ref} className="gap-2" onClick={click} dir="rtl">
      حفظ
    </Button>,
  );
  const button = screen.getByRole("button", { name: "حفظ" });
  expect(ref.current).toBe(button);
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveClass("gap-2", "bg-primary");
  expect(button).not.toHaveClass("gap-3");
  await user.tab();
  expect(button).toHaveFocus();
  await user.keyboard("{Enter} ");
  expect(click).toHaveBeenCalledTimes(2);
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
});

it("prevents double submission during loading and exposes a localized label", async () => {
  const click = vi.fn();
  const view = render(
    <Button loading loadingText="Saving" onClick={click}>
      Save
    </Button>,
  );
  const button = screen.getByRole("button", { name: "Saving" });
  expect(button).toHaveAttribute("aria-busy", "true");
  // The spinner is decorative: the button already says it is busy.
  expect(button.querySelector("[data-slot=spinner]")).toHaveAttribute("aria-hidden", "true");
  expect(screen.queryByRole("status")).toBeNull();
  expect(button).toBeDisabled();
  await userEvent.click(button);
  expect(click).not.toHaveBeenCalled();
  view.rerender(<Button disabled>Save</Button>);
  expect(button).toHaveAttribute("data-disabled");
  expect(button).not.toHaveAttribute("aria-busy");
});

it("slots a real anchor and preserves its ref, classes and disabled semantics", () => {
  const ref = createRef<HTMLAnchorElement>();
  const view = render(
    <Button asChild ref={ref} size="lg" variant="secondary">
      <a href="#guide">Guide</a>
    </Button>,
  );
  expect(ref.current).toBe(screen.getByRole("link"));
  expect(ref.current).toHaveClass("text-xl", "bg-secondary");
  view.rerender(
    <Button asChild disabled>
      <a href="#guide">Guide</a>
    </Button>,
  );
  expect(view.container.querySelector("a")).toHaveAttribute("inert");
});
