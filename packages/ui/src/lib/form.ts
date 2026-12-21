"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues, type UseFormProps } from "react-hook-form";
import type { ZodType } from "zod";

/** Accept native field values, validate them and infer transformed submission data. */
export function useZodForm<Input extends FieldValues, Output>(
  schema: ZodType<Output, Input>,
  options: Omit<UseFormProps<Input, unknown, Output>, "resolver"> = {},
) {
  return useForm<Input, unknown, Output>({
    ...options,
    resolver: zodResolver<Input, unknown, Output>(schema),
  });
}
