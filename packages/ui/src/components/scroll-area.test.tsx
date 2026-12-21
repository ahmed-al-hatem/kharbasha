import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";
import { ScrollArea } from "./scroll-area";

it("gives the scrolling viewport a name and keyboard focus", async () => {
  const { container } = render(
    <ScrollArea orientation="both" dir="rtl" label="ملاحظات" type="always">
      النص
    </ScrollArea>,
  );
  const area = screen.getByRole("region", { name: "ملاحظات" });
  await userEvent.tab();
  expect(area).toHaveFocus();
  expect(area.parentElement).toHaveAttribute("dir", "rtl");
  expect(area.style.overflowX).toBe("scroll");
  expect(area.style.overflowY).toBe("scroll");
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
