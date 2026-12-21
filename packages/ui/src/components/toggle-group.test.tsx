import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { expect, it, vi } from "vitest";
import { ToggleGroup } from "./toggle-group";
const choices = (
  <>
    <ToggleGroup.Item value="a">A</ToggleGroup.Item>
    <ToggleGroup.Item value="b">B</ToggleGroup.Item>
  </>
);
it("navigates in RTL and preserves native reset and form submission", async () => {
  const user = userEvent.setup();
  const view = render(
    <form>
      <ToggleGroup
        type="single"
        dir="rtl"
        aria-label="Mode"
        name="mode"
        defaultValue="a"
      >
        {choices}
      </ToggleGroup>
      <button type="reset">Reset</button>
    </form>,
  );
  const form = view.container.querySelector("form")!;
  await user.tab();
  await user.keyboard("{ArrowLeft} ");
  await waitFor(() => expect(new FormData(form).get("mode")).toBe("b"));
  await user.click(screen.getByText("Reset"));
  await waitFor(() => expect(new FormData(form).get("mode")).toBe("a"));
  expect(
    (
      await axe(view.container, {
        rules: { "color-contrast": { enabled: false } },
      })
    ).violations,
  ).toEqual([]);
});
it("retains the controlled selection until the owner updates", async () => {
  const change = vi.fn();
  render(
    <ToggleGroup
      type="multiple"
      aria-label="Tags"
      value={["a"]}
      onValueChange={change}
    >
      {choices}
    </ToggleGroup>,
  );
  await userEvent.click(screen.getByText("B"));
  expect(change).toHaveBeenCalledWith(["a", "b"]);
  expect(screen.getByText("B")).toHaveAttribute("aria-pressed", "false");
});
