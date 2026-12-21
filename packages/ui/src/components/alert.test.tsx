import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Alert } from "./alert";
it("uses polite announcements unless urgent", async () => {
  const { container } = render(
    <div dir="rtl">
      <Alert variant="success">
        <Alert.Title>تم</Alert.Title>
      </Alert>
      <Alert variant="error">
        <Alert.Description>فشل الحفظ</Alert.Description>
      </Alert>
    </div>,
  );
  expect(screen.getByRole("status")).toHaveTextContent("تم");
  expect(screen.getByRole("alert")).toHaveTextContent("فشل");
  expect(screen.queryByRole("img")).toBeNull();
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("keeps the tab stop on an action", async () => {
  const user = userEvent.setup();
  render(
    <Alert role="note" size="sm">
      <button>Retry</button>
    </Alert>,
  );
  expect(screen.getByRole("note")).toHaveAttribute("data-size", "sm");
  await user.tab();
  expect(screen.getByRole("button")).toHaveFocus();
});
