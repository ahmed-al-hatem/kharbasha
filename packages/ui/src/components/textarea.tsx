"use client";

import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const textareaVariants = cva(
  "kh-textarea block w-full min-w-0 min-h-space-16 resize-y border-border bg-input font-text text-input-foreground leading-body placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:resize-none",
  {
    variants: {
      variant: {
        paper: "rounded-mini shadow-small",
        compact: "rounded-md",
      },
      size: {
        sm: "py-optical-6 ps-3 pe-3 text-base",
        md: "py-2 ps-4 pe-4 text-base",
        lg: "py-optical-10 ps-5 pe-5 text-lg",
      },
    },
    defaultVariants: { variant: "paper", size: "md" },
  },
);

export type TextareaProps = Omit<ComponentPropsWithRef<"textarea">, "size"> &
  VariantProps<typeof textareaVariants> & {
    onValueChange?: (value: string) => void;
    loading?: boolean;
    invalid?: boolean;
  };

export function Textarea({
  variant,
  size,
  className,
  onValueChange,
  onChange,
  disabled,
  readOnly,
  loading,
  invalid,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  const error = invalid ?? ariaInvalid;
  const hasError = !!error && error !== "false";
  return (
    <textarea
      data-slot="textarea"
      data-state={
        disabled
          ? "disabled"
          : loading
            ? "loading"
            : hasError
              ? "invalid"
              : readOnly
                ? "read-only"
                : "idle"
      }
      data-disabled={disabled ? "" : undefined}
      aria-busy={loading || undefined}
      aria-invalid={error}
      disabled={disabled}
      readOnly={loading || readOnly}
      className={cn(textareaVariants({ variant, size }), className)}
      onChange={(event) => {
        onChange?.(event);
        onValueChange?.(event.currentTarget.value);
      }}
      {...props}
    />
  );
}
