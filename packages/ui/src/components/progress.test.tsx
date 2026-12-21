import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Progress } from "./progress";
it("names progress and supplies a logical fill for custom ranges", async () => {
  const { container, rerender } = render(
    <Progress
      dir="rtl"
      aria-label="التحميل"
      variant="task"
      size="md"
      value={3}
      max={12}
    />,
  );
  const bar = screen.getByRole("progressbar", { name: "التحميل" });
  expect(bar).toHaveAttribute("aria-valuenow", "3");
  expect(bar).toHaveAttribute("aria-valuemax", "12");
  expect(bar.firstElementChild).toHaveStyle({ inlineSize: "25%" });
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
  rerender(<Progress value={102} aria-label="Done" />);
  expect(bar).toHaveAttribute("data-state", "complete");
});
it("exposes an unknown amount without an invented value", () => {
  render(<Progress value={null} aria-label="Syncing" />);
  const bar = screen.getByRole("progressbar");
  expect(bar).toHaveAttribute("data-state", "indeterminate");
  expect(bar).not.toHaveAttribute("aria-valuenow");
  expect(bar.tabIndex).toBe(-1);
});
