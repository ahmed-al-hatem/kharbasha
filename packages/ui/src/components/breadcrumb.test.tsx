import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Breadcrumb } from "./breadcrumb";
it("keeps the current page outside tab order and mirrors the trail in Arabic", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <Breadcrumb dir="rtl" aria-label="المسار">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link asChild>
            <a href="/">الرئيسية</a>
          </Breadcrumb.Link>
          <Breadcrumb.Separator />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>المكتبة</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb>,
  );
  await user.tab();
  expect(screen.getByRole("link")).toHaveFocus();
  expect(screen.getByText("المكتبة")).toHaveAttribute("aria-current", "page");
  expect(container.querySelector("svg")).toHaveClass("rtl:-scale-x-100");
  await user.tab();
  expect(document.body).toHaveFocus();
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
