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

it("keeps the ordered list structure and default English name in LTR", () => {
  render(
    <Breadcrumb>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
          <Breadcrumb.Separator />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Notes</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb>,
  );
  const nav = screen.getByRole("navigation");
  expect(nav).toHaveAccessibleName();
  expect(screen.getByRole("list").tagName).toBe("OL");
  expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(2);
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
});
