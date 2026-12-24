import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, it, vi } from "vitest"
import { axe } from "vitest-axe"
import { FileUpload } from "./file-upload"
import { Field } from "./field"

const noCanvas = { rules: { "color-contrast": { enabled: false } } }
const file = (name: string, type: string, size = 10) => new File(["x".repeat(size)], name, { type })

it("picks files with the button, lists them and removes one", async () => {
  const user = userEvent.setup({ applyAccept: false })
  const change = vi.fn()
  const { container } = render(<main><Field>
    <Field.Label>Attachments</Field.Label>
    <FileUpload accept=".pdf,image/*" maxSize={1000} onValueChange={change} />
  </Field></main>)
  const zone = screen.getByRole("button", { name: "Attachments" })
  expect(zone).toHaveAccessibleDescription("Up to 1 kB each")
  expect((await axe(container, noCanvas)).violations).toEqual([])
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  await user.upload(input, [file("plan.pdf", "application/pdf"), file("notes.txt", "text/plain"), file("big.png", "image/png", 2000)])
  expect(change).toHaveBeenLastCalledWith([expect.objectContaining({ name: "plan.pdf" })])
  expect(screen.getByText("notes.txt isn't an allowed file type")).toBeInTheDocument()
  expect(screen.getByText("big.png is larger than 1 kB")).toBeInTheDocument()
  expect(screen.getByRole("status")).toHaveTextContent("notes.txt isn't an allowed file type")
  await user.click(screen.getByRole("button", { name: "Remove plan.pdf" }))
  expect(change).toHaveBeenLastCalledWith([])
  expect(screen.queryByText("plan.pdf")).toBeNull()
})

it("takes dropped files, limits the count and shows upload progress and errors", async () => {
  let report: (progress: number) => void = () => {}
  let finish = () => {}
  const onUpload = vi.fn((picked: File, progress: (n: number) => void) => {
    if (picked.name === "broken.pdf") return Promise.reject(new Error("The server refused broken.pdf"))
    report = progress
    return new Promise<void>((resolve) => { finish = resolve })
  })
  const { container } = render(<FileUpload aria-label="Upload" maxFiles={2} onUpload={onUpload} />)
  const zone = container.querySelector(".kh-file-zone")!
  fireEvent.dragEnter(zone, { dataTransfer: { files: [] } })
  expect(zone).toHaveAttribute("data-dragging")
  fireEvent.drop(zone, { dataTransfer: { files: [file("a.pdf", "application/pdf"), file("broken.pdf", "application/pdf"), file("c.pdf", "application/pdf")] } })
  expect(zone).not.toHaveAttribute("data-dragging")
  expect(screen.getByText("You can add up to 2 files")).toBeInTheDocument()
  expect(onUpload).toHaveBeenCalledTimes(2)
  expect(await screen.findAllByText("The server refused broken.pdf")).toHaveLength(2)
  const bar = screen.getByRole("progressbar", { name: "Uploading a.pdf" })
  report(60)
  await waitFor(() => expect(bar).toHaveAttribute("aria-valuenow", "60"))
  finish()
  await waitFor(() => expect(screen.queryByRole("progressbar")).toBeNull())
  expect(screen.getByRole("status")).toHaveTextContent("a.pdf uploaded")
})

it("replaces the file when only one is allowed", async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  const { container } = render(<FileUpload aria-label="Avatar" multiple={false} onValueChange={change} />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  await user.upload(input, file("one.png", "image/png"))
  await user.upload(input, file("two.png", "image/png"))
  expect(change).toHaveBeenLastCalledWith([expect.objectContaining({ name: "two.png" })])
  expect(screen.queryByText("one.png")).toBeNull()
})
