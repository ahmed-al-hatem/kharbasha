import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";
import { AspectRatio } from "./aspect-ratio";
it("applies the notebook frame ratio and allows focusable content", async () => {
  const ref = createRef<HTMLDivElement>();
  const { container, rerender } = render(
    <AspectRatio ref={ref}>
      <a href="#read">Read</a>
    </AspectRatio>,
  );
  expect(ref.current?.parentElement?.style.paddingBottom).toBe("62.5%");
  await userEvent.tab();
  expect(screen.getByRole("link")).toHaveFocus();
  expect((await axe(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  rerender(<AspectRatio ref={ref} ratio={1} fit="contain" variant="plain" />);
  expect(ref.current?.parentElement?.style.paddingBottom).toBe("100%");
  expect(ref.current).toHaveClass("kh-frame-contain");
});
