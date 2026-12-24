import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { axe } from "vitest-axe"
import { Field } from "./field"
import { Input } from "./input"
import { LocaleProvider } from "../lib/locale"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }

it("labels, describes and marks its control, and shows the error", async () => {
  const { container } = render(<main>
    <Field required error="Enter a full email address.">
      <Field.Label>Email</Field.Label>
      <Field.Control><Input type="email" /></Field.Control>
      <Field.Description>We reply here.</Field.Description>
      <Field.Error />
    </Field>
  </main>)
  const box = screen.getByRole("textbox", { name: "Email" })
  expect(box).toBeRequired()
  expect(box).toHaveAttribute("aria-invalid", "true")
  expect(box).toHaveAccessibleDescription("We reply here. Enter a full email address.")
  expect(container.querySelector("[data-slot='field']")).toHaveAttribute("data-invalid", "")
  expect((await axe(container, noCanvas)).violations).toEqual([])
})

it("renders no error until there is a message, and translates the optional note", () => {
  render(<LocaleProvider locale="ar-SY"><main dir="rtl">
    <Field disabled controlId="nick">
      <Field.Label optional>اللقب</Field.Label>
      <Field.Control><Input /></Field.Control>
      <Field.Error />
    </Field>
  </main></LocaleProvider>)
  const box = screen.getByRole("textbox", { name: /اللقب/ })
  expect(box).toHaveAttribute("id", "nick")
  expect(box).toBeDisabled()
  expect(box).not.toHaveAttribute("aria-describedby")
  expect(screen.getByText("(اختياري)")).toBeInTheDocument()
  expect(document.querySelector("[data-slot='field-error']")).toBeNull()
})
