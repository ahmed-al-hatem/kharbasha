"use client";
import { useId } from "react";
import { z } from "zod";
import { Input } from "../packages/ui/src/components/input";
import { Button } from "../packages/ui/src/components/button";
import { useZodForm } from "../packages/ui/src/lib/form";

const schema = z.object({
  title: z.string().trim().min(3, "Enter at least three characters."),
});

export default function InputExample() {
  const id = useId();
  const form = useZodForm(schema, { defaultValues: { title: "" } });
  const error = form.formState.errors.title;
  return (
    <form
      className="grid gap-4"
      onSubmit={form.handleSubmit((values) => form.reset(values))}
    >
      <label htmlFor={id}>Notebook title</label>
      <Input
        id={id}
        placeholder="Field notes"
        {...form.register("title")}
        invalid={!!error}
        aria-describedby={error ? id + "-error" : undefined}
      />
      {error && (
        <p role="alert" id={id + "-error"}>
          {error.message}
        </p>
      )}
      {form.formState.isSubmitSuccessful &&
        !form.formState.isDirty &&
        !error && <p role="status">Title accepted</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Check title</Button>
        <Button variant="ghost" onClick={() => form.reset({ title: "" })}>
          Reset
        </Button>
      </div>
      <Input
        aria-label="Author"
        variant="compact"
        size="sm"
        readOnly
        defaultValue="Ahmad"
      />
      <Input
        aria-label="Archive"
        size="lg"
        disabled
        defaultValue="Archive locked"
      />
      <Input aria-label="Sync status" loading defaultValue="Syncing…" />
    </form>
  );
}
