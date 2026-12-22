import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Kbd, KbdGroup } from "./kbd";
it("isolates multi-key shortcuts from Arabic prose", async () => {
  const { container } = render(
    <p dir="rtl">
      اضغط{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
      </KbdGroup>
    </p>,
  );
  const ctrl = screen.getByText("Ctrl");
  expect(ctrl.tagName).toBe("KBD");
  expect(ctrl.parentElement).toHaveAttribute("dir", "ltr");
  expect(ctrl.tabIndex).toBe(-1);
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("allows native labels, direction and styling overrides", () => {
  render(
    <Kbd variant="flat" dir="rtl" size="sm" title="Enter">
      إدخال
    </Kbd>,
  );
  expect(screen.getByTitle("Enter")).toHaveClass("bg-note-yellow", "text-xs");
  expect(screen.getByTitle("Enter")).toHaveAttribute("dir", "rtl");
});
