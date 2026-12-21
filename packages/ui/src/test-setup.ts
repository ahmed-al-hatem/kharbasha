import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
if (typeof window !== "undefined") {
  if (!window.ResizeObserver)
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  if (!Element.prototype.scrollIntoView)
    Element.prototype.scrollIntoView = vi.fn();
}
