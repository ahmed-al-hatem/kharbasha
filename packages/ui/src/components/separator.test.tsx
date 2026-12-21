import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import { axe } from "vitest-axe";
import { Separator } from "./separator";

it("defaults to a decorative horizontal rule", () => {
  const ref = createRef<HTMLDivElement>();
  render(<Separator ref={ref} size="sm" />);
  expect(ref.current).toHaveAttribute("data-orientation", "horizontal");
  expect(ref.current).toHaveClass("border-faint", "border-dashed");
  expect(screen.queryByRole("separator")).toBeNull();
});
it("exposes meaningful vertical rules without a tab stop", async () => {
  const { container } = render(
    <div dir="rtl">
      أ
      <Separator
        decorative={false}
        orientation="vertical"
        size="lg"
        variant="solid"
      />
      ب
    </div>,
  );
  const rule = screen.getByRole("separator");
  expect(rule).toHaveAttribute("aria-orientation", "vertical");
  expect(rule).toHaveClass("border-solid", "border-border");
  expect(rule.tabIndex).toBe(-1);
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
