import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { z } from "zod";
import { Input } from "../components/input";
import { useZodForm } from "./form";

it("retains the name, connects errors, transforms values and restores defaults", async () => {
  const user = userEvent.setup();
  const submit = vi.fn();
  const schema = z.object({
    edition: z.string().regex(/^\d+$/, "Use digits").transform(Number),
  });
  function Example() {
    const form = useZodForm(schema, { defaultValues: { edition: "3" } });
    const error = form.formState.errors.edition;
    return (
      <form
        aria-label="Book"
        onSubmit={form.handleSubmit((values) => submit(values.edition))}
      >
        <label htmlFor="edition">Edition</label>
        <Input
          id="edition"
          {...form.register("edition")}
          invalid={!!error}
          aria-describedby={error ? "error" : undefined}
        />
        {error && (
          <span role="alert" id="error">
            {error.message}
          </span>
        )}
        <button type="submit">Save</button>
        <button type="button" onClick={() => form.reset()}>
          Reset
        </button>
      </form>
    );
  }
  render(<Example />);
  const input = screen.getByRole("textbox", { name: "Edition" });
  expect(
    new FormData(screen.getByRole<HTMLFormElement>("form")).get("edition"),
  ).toBe("3");
  await user.clear(input);
  await user.keyboard("abc{Enter}");
  await screen.findByRole("alert");
  expect(input).toHaveAccessibleDescription("Use digits");
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(submit).not.toHaveBeenCalled();
  await user.clear(input);
  await user.keyboard("4{Enter}");
  await waitFor(() => expect(submit).toHaveBeenCalledWith(4));
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(input).toHaveValue("3");
  expect(screen.queryByRole("alert")).toBeNull();
});
