import { createRef } from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Toast } from "./toast";

it("announces a polite status and supports F8, Tab and Enter", async () => {
  const user = userEvent.setup();
  const undo = vi.fn();
  const onChange = vi.fn();
  const ref = createRef<HTMLLIElement>();
  const { container } = render(
    <Toast.Provider duration={Infinity}>
      <Toast.Root
        variant="success"
        defaultOpen
        onOpenChange={onChange}
        ref={ref}
      >
        <Toast.Title>Saved</Toast.Title>
        <Toast.Description>Changes saved</Toast.Description>
        <Toast.Action altText="Undo from history" onClick={undo}>
          Undo
        </Toast.Action>
        <Toast.Close />
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>,
  );
  expect(ref.current).toHaveClass("bg-success", "text-success-foreground");
  expect(ref.current).toHaveAttribute("data-state", "open");
  expect(await screen.findByRole("status")).toHaveAttribute(
    "aria-live",
    "polite",
  );
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Saved"),
  );
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
  fireEvent.keyDown(document, { key: "F8", code: "F8" });
  expect(screen.getByRole("list")).toHaveFocus();
  await user.tab();
  expect(ref.current).toHaveFocus();
  await user.tab();
  expect(screen.getByRole("button", { name: "Undo" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(undo).toHaveBeenCalledOnce();
  expect(onChange).toHaveBeenCalledWith(false);
  expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
});

it("lets a controlled RTL host handle Escape, close and urgent announcements", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const tree = (open: boolean) => (
    <Toast.Provider label="تنبيه">
      <Toast variant="error" size="lg" open={open} onOpenChange={onChange}>
        <Toast.Title>تعذر الحفظ</Toast.Title>
        <Toast.Close>إغلاق</Toast.Close>
      </Toast>
      <Toast.Viewport dir="rtl" label="التنبيهات ({hotkey})" />
    </Toast.Provider>
  );
  const { rerender } = render(tree(true));
  expect(await screen.findByRole("status")).toHaveAttribute(
    "aria-live",
    "assertive",
  );
  expect(screen.getByRole("list")).toHaveAttribute("dir", "rtl");
  const close = screen.getByRole("button", { name: "إغلاق" });
  close.focus();
  await user.keyboard("{Enter}");
  expect(onChange).toHaveBeenCalledWith(false);
  onChange.mockClear();
  close.focus();
  await user.keyboard("{Escape}");
  expect(onChange).toHaveBeenCalledWith(false);
  rerender(tree(false));
  await waitFor(() =>
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument(),
  );
});

it("marks a pending notification busy and lets users dismiss it", async () => {
  const user = userEvent.setup();
  render(
    <Toast.Provider>
      <Toast loading size="sm">
        <Toast.Title>Saving</Toast.Title>
        <Toast.Close />
      </Toast>
      <Toast.Viewport />
    </Toast.Provider>,
  );
  expect(screen.getByRole("listitem")).toHaveAttribute("aria-busy", "true");
  screen.getByRole("button", { name: "Close" }).focus();
  await user.keyboard(" ");
  expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
});
