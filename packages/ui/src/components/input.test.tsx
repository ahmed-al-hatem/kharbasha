import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import { Input } from "./input";

it("supports native forms, refs, keyboard input, accessible labels and reset", async () => {
  const ref = createRef<HTMLInputElement>();
  const user = userEvent.setup();
  const view = render(
    <form dir="rtl">
      <label htmlFor="title">العنوان</label>
      <Input
        id="title"
        ref={ref}
        defaultValue="كتاب"
        name="title"
        htmlSize={12}
      />
    </form>,
  );
  const input = screen.getByRole("textbox", { name: "العنوان" });
  expect(input).toBe(ref.current);
  expect(input).toHaveAttribute("size", "12");
  await user.tab();
  expect(input).toHaveFocus();
  await user.keyboard("{End}نا");
  const form = ref.current!.form!;
  expect(new FormData(form).get("title")).toBe("كتابنا");
  form.reset();
  expect(input).toHaveValue("كتاب");
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
});

it("supports controlled values, native events, and invalid state", async () => {
  const change = vi.fn();
  const next = vi.fn();
  render(
    <Input
      aria-label="Title"
      value="A"
      invalid
      onValueChange={next}
      onChange={change}
    />,
  );
  const input = screen.getByRole("textbox");
  await userEvent.type(input, "B");
  expect(change).toHaveBeenCalledOnce();
  expect(next).toHaveBeenCalledWith("AB");
  expect(input).toHaveValue("A");
  expect(input).toHaveAttribute("aria-invalid", "true");
});

it("keeps loading values focusable and immutable and skips disabled controls", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Input aria-label="Disabled" disabled />
      <Input loading aria-label="Busy" defaultValue="Existing" />
    </>,
  );
  await user.tab();
  const busy = screen.getByLabelText("Busy");
  expect(busy).toHaveFocus();
  expect(busy).toHaveAttribute("aria-busy", "true");
  await user.keyboard("x");
  expect(busy).toHaveValue("Existing");
});
