import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Table } from "./table";
it("exposes native header relationships and a keyboard scroll region", async () => {
  const ref = createRef<HTMLTableElement>();
  const user = userEvent.setup();
  const { container } = render(
    <Table ref={ref} dir="rtl" scrollLabel="البيانات">
      <Table.Caption>الدفتر</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>الفصل</Table.Head>
          <Table.Head>الصفحة</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Head scope="row">الرسم</Table.Head>
          <Table.Cell>١</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>,
  );
  expect(screen.getByRole("table", { name: "الدفتر" })).toBe(ref.current);
  expect(screen.getByRole("rowheader")).toHaveTextContent("الرسم");
  expect(screen.getAllByRole("columnheader")).toHaveLength(2);
  await user.tab();
  expect(screen.getByRole("region")).toHaveFocus();
  expect(
    (await axe(container, { rules: { "color-contrast": { enabled: false } } }))
      .violations,
  ).toEqual([]);
});
it("respects overrides and native props", () => {
  render(
    <Table
      aria-label="Items"
      size="sm"
      variant="plain"
      className="text-base"
    />,
  );
  expect(screen.getByRole("table")).toHaveClass("text-base", "bg-background");
  expect(screen.getByRole("table")).not.toHaveClass("text-sm");
});
