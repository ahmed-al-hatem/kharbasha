import { createRef } from "react";
import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Avatar } from "./avatar";

afterEach(() => vi.unstubAllGlobals());

it("keeps Arabic initials readable, passes the ref and does not add a tab stop", async () => {
  const ref = createRef<HTMLSpanElement>();
  const user = userEvent.setup();
  const { container } = render(
    <main dir="rtl">
      <Avatar.Root
        ref={ref}
        variant="info"
        size="lg"
        className="custom"
        role="img"
        aria-label="أحمد"
      >
        <Avatar.Fallback>أح</Avatar.Fallback>
      </Avatar.Root>
      <button>Next</button>
    </main>,
  );
  expect(screen.getByRole("img", { name: "أحمد" })).toBe(ref.current);
  expect(ref.current).toHaveClass("custom", "size-14", "bg-info");
  await user.tab();
  expect(screen.getByRole("button")).toHaveFocus();
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});

it.each(["load", "error"])(
  "resolves the image %s event with the correct content",
  (event) => {
    const image = new Image();
    vi.stubGlobal(
      "Image",
      class {
        constructor() {
          return image;
        }
      },
    );
    const onChange = vi.fn();
    render(
      <Avatar>
        <Avatar.Image
          src="/author.jpg"
          alt="Ahmad"
          onLoadingStatusChange={onChange}
        />
        <Avatar.Fallback>AH</Avatar.Fallback>
      </Avatar>,
    );
    expect(screen.getByText("AH")).toBeVisible();
    // jsdom loads no images, so report the state a browser would.
    if (event === "load") {
      Object.defineProperty(image, "complete", { value: true });
      Object.defineProperty(image, "naturalWidth", { value: 64 });
    }
    act(() => {
      image.dispatchEvent(new Event(event));
    });
    if (event === "load") {
      expect(onChange).toHaveBeenLastCalledWith("loaded");
      expect(screen.getByRole("img", { name: "Ahmad" })).toHaveClass(
        "object-cover",
      );
      expect(screen.queryByText("AH")).not.toBeInTheDocument();
    } else {
      expect(onChange).toHaveBeenLastCalledWith("error");
      expect(screen.getByText("AH")).toBeVisible();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    }
  },
);
