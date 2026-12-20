import { render } from "@testing-library/react";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "./icon";
import { it, expect } from "vitest";
it("mirrors only directional glyphs and preserves an Arabic accessible name", () => {
  const { container, getByLabelText } = render(
    <div dir="rtl">
      <Icon icon={ArrowRight} directional aria-label="التالي" />
      <Icon icon={Check} />
    </div>,
  );
  expect(getByLabelText("التالي")).toHaveClass("rtl:-scale-x-100");
  const mark = container.querySelectorAll("svg")[1];
  expect(mark).toHaveAttribute("aria-hidden", "true");
  expect(mark).toHaveAttribute("stroke", "currentColor");
  expect(mark).not.toHaveClass("rtl:-scale-x-100");
});
