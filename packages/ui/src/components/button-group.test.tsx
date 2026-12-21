import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it } from "vitest";
import { ButtonGroup } from "./button-group";
import { Button } from "./button";
it("keeps independent actions in DOM tab order in RTL", async () => {
  const user = userEvent.setup();
  const view = render(
    <ButtonGroup aria-label="التنسيق" dir="rtl" variant="joined">
      <Button>نسخ</Button>
      <Button disabled>قص</Button>
      <Button>لصق</Button>
    </ButtonGroup>,
  );
  expect(screen.getByRole("group")).toHaveAttribute("data-variant", "joined");
  await user.tab();
  expect(screen.getByText("نسخ").closest("button")).toHaveFocus();
  await user.tab();
  expect(screen.getByText("لصق").closest("button")).toHaveFocus();
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
});
it("allows a vertical slotted container", () => {
  render(
    <ButtonGroup orientation="vertical" size="lg" asChild>
      <section>Tools</section>
    </ButtonGroup>,
  );
  expect(screen.getByRole("group")).toHaveAttribute(
    "data-orientation",
    "vertical",
  );
});
