import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import { axe } from "vitest-axe";
import { Badge } from "./badge";

it("offers text and color for each status without adding a tab stop", async () => {
  const ref = createRef<HTMLSpanElement>();
  const { container } = render(
    <div dir="rtl">
      <Badge variant="success" ref={ref}>
        جاهز
      </Badge>
      <Badge variant="info" size="lg">
        للمراجعة
      </Badge>
      <Badge variant="warning">قيد الانتظار</Badge>
      <Badge variant="error">غير صالح</Badge>
      <Badge variant="destructive" size="sm">
        محذوف
      </Badge>
    </div>,
  );
  expect(ref.current?.tabIndex).toBe(-1);
  expect(ref.current).toHaveClass("bg-success", "text-success-foreground");
  expect(screen.getByText("محذوف")).toHaveClass("text-xs", "bg-destructive");
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("preserves native attributes on an alternative element", () => {
  render(
    <Badge variant="outline" asChild className="px-3">
      <time dateTime="2026-12-21">Today</time>
    </Badge>,
  );
  expect(screen.getByText("Today")).toHaveAttribute("datetime", "2026-12-21");
  expect(screen.getByText("Today")).toHaveClass("px-3");
});
