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

it("opens submenus toward the inline end and moves between menus while open", async () => {
  const user = userEvent.setup();
  render(
    <Menubar aria-label="Application">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Sub>
            <Menubar.SubTrigger>Export</Menubar.SubTrigger>
            <Menubar.SubContent>
              <Menubar.Item>PDF</Menubar.Item>
            </Menubar.SubContent>
          </Menubar.Sub>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Grid</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar>,
  );
  await user.tab();
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(screen.getByText("Export")).toHaveFocus());
  await user.keyboard("{ArrowRight}");
  await waitFor(() => expect(screen.getByText("PDF")).toHaveFocus());
  await user.keyboard("{ArrowLeft}");
  await waitFor(() => expect(screen.getByText("Export")).toHaveFocus());
  await user.keyboard("{ArrowRight}");
  await waitFor(() => expect(screen.getByText("PDF")).toHaveFocus());
  // From an item without a submenu, the inline-end arrow moves to the next menu.
  await user.keyboard("{ArrowRight}");
  await waitFor(() => expect(screen.getByText("View")).toHaveAttribute("data-state", "open"));
});
