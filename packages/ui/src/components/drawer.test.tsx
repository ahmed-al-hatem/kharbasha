import { expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./drawer";
import { Dialog } from "./dialog";
it("keeps a visible keyboard alternative to swipe dismissal", async () => {
  render(
    <Drawer>
      <Drawer.Trigger>Read</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Title</Drawer.Title>
        <Drawer.Description>Help</Drawer.Description>
        <Drawer.Close>Close</Drawer.Close>
      </Drawer.Content>
    </Drawer>,
  );
  const user = userEvent.setup();
  await user.tab();
  await user.keyboard("{Enter}");
  const box = screen.getByRole("dialog");
  expect(box).toHaveAttribute("data-presentation", "drawer");
  expect(
    (await axe(box, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
  await user.keyboard("{Enter}");
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("allows downward dismissal only from the handle", () => {
  const change = vi.fn();
  render(
    <Dialog open onOpenChange={change}>
      <Dialog.Content>
        <Dialog.Title>Title</Dialog.Title>
        <Dialog.Description>Help</Dialog.Description>
        <Dialog.Close>Done</Dialog.Close>
      </Dialog.Content>
    </Dialog>,
  );
  const box = screen.getByRole("dialog");
  expect(box).toHaveAttribute("data-presentation", "adaptive");
  const grip = box.querySelector(".kh-handle")!;
  const gesture = (y: number) => {
    for (const [event, clientY] of [
      ["pointerdown", 100],
      ["pointerup", y],
    ] as const)
      fireEvent(grip, new MouseEvent(event, { bubbles: true, clientY }));
  };
  gesture(0);
  expect(change).not.toHaveBeenCalled();
  gesture(200);
  expect(change).toHaveBeenCalledWith(false);
});
