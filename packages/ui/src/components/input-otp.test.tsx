import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import { InputOTP } from "./input-otp";
it("accepts mixed digit sets and pasted codes in a single RTL tab stop, then resets", async () => {
  const user = userEvent.setup();
  const view = render(
    <form dir="rtl">
      <InputOTP
        aria-label="رمز التحقق"
        name="code"
        defaultValue="١٢"
        required
      />
      <button type="reset">Reset</button>
    </form>,
  );
  const field = screen.getByRole("textbox");
  expect(field).toHaveValue("12");
  expect(field).toBeInvalid();
  await user.tab();
  expect(field).toHaveFocus();
  await user.paste("٠۱۲ ٣-٤5");
  expect(field).toHaveValue("012345");
  expect(field).toBeValid();
  expect(new FormData(view.container.querySelector("form")!).get("code")).toBe(
    "012345",
  );
  await user.keyboard("{Backspace}X");
  expect(field).toHaveValue("01234");
  await user.click(screen.getByRole("button"));
  expect(field).toHaveValue("12");
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
});
it("retains controlled values and protects busy entries", async () => {
  const onValueChange = vi.fn();
  const view = render(
    <InputOTP
      aria-label="Code"
      value="1"
      maxLength={4}
      onValueChange={onValueChange}
    />,
  );
  const field = screen.getByRole("textbox");
  await userEvent.type(field, "2");
  expect(onValueChange).toHaveBeenCalledWith("12");
  expect(field).toHaveValue("1");
  view.rerender(<InputOTP aria-label="Code" value="1" loading />);
  expect(field).toHaveAttribute("readonly");
});
