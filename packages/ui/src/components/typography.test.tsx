import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Typography } from "./typography";

it("keeps heading structure when size changes", async () => {
  const { container } = render(
    <div dir="rtl" lang="ar">
      <Typography variant="hero">المفكرة</Typography>
      <Typography variant="chapter" size="sm">
        الفهرس
      </Typography>
      <Typography>
        أضف <Typography variant="marker">صفحة</Typography>
      </Typography>
    </div>,
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "المفكرة",
  );
  expect(screen.getByRole("heading", { level: 2 })).toHaveClass("text-sm");
  expect(screen.getByText("صفحة").tagName).toBe("MARK");
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("retains link semantics through Slot", async () => {
  const user = userEvent.setup();
  render(
    <Typography asChild variant="title">
      <a href="#notes">Notes</a>
    </Typography>,
  );
  await user.tab();
  expect(screen.getByRole("link")).toHaveFocus();
});
