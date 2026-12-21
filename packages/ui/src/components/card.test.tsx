import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";

it("renders noninteractive paper with a caller-selected heading level", async () => {
  const ref = createRef<HTMLDivElement>();
  const { container } = render(
    <Card ref={ref} variant="note" size="lg" dir="rtl" className="gap-2">
      <CardHeader>
        <CardTitle asChild>
          <h2>ملاحظة</h2>
        </CardTitle>
        <CardDescription>اليوم</CardDescription>
      </CardHeader>
      <CardContent>مسودة</CardContent>
      <CardFooter>١٢</CardFooter>
    </Card>,
  );
  expect(ref.current).toHaveClass("bg-accent", "gap-2");
  expect(ref.current).not.toHaveClass("gap-4");
  expect(ref.current?.tabIndex).toBe(-1);
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("ملاحظة");
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("allows a native action to own keyboard and disabled behavior", async () => {
  const user = userEvent.setup();
  const activate = vi.fn();
  render(
    <>
      <Card asChild>
        <button disabled>Unavailable</button>
      </Card>
      <Card asChild variant="outline" size="sm">
        <button onClick={activate}>Preview</button>
      </Card>
    </>,
  );
  await user.tab();
  expect(screen.getByText("Preview")).toHaveFocus();
  await user.keyboard("{Enter} ");
  expect(activate).toHaveBeenCalledTimes(2);
});
