import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import { axe } from "vitest-axe";
import { Menubar } from "./menubar";

it("supports roving focus, typeahead, disabled items and Escape", async () => {
  const user = userEvent.setup();
  const select = vi.fn();
  const { container } = render(
    <main>
      <Menubar dir="rtl" aria-label="Application">
        <Menubar.Menu>
          <Menubar.Trigger>File</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item disabled>Save</Menubar.Item>
            <Menubar.Item>Open</Menubar.Item>
            <Menubar.Item onSelect={select}>Export</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Edit</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Paste</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>
    </main>,
  );
  await user.tab();
  expect(screen.getByText("File")).toHaveFocus();
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(screen.getByText("Open")).toHaveFocus());
  await user.keyboard("e");
  await waitFor(() => expect(screen.getByText("Export")).toHaveFocus());
  await user.keyboard("{Enter}");
  expect(select).toHaveBeenCalledOnce();
  await waitFor(() => expect(screen.getByText("File")).toHaveFocus());
  await user.keyboard("{ArrowLeft}");
  await waitFor(() => expect(screen.getByText("Edit")).toHaveFocus());
  await user.keyboard("{Enter}{Escape}");
  await waitFor(() => expect(screen.getByText("Edit")).toHaveFocus());
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
